import type { INestApplication, Type } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import { withSystem, type PrismaClient } from '@shikhi/db';
import { randomUUID } from 'node:crypto';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { configureApp } from '../src/bootstrap';
import type { AuthUser } from '../src/common/request-context';
import { loadEnv } from '../src/config/env';
import { PrismaService } from '../src/infra/prisma.service';
import { RedisService } from '../src/infra/redis';

export interface TestApp {
  app: INestApplication;
  prisma: PrismaClient;
  http: () => ReturnType<typeof request>;
  tokenFor: (user: { id: string; role: AuthUser['role'] }) => string;
  close: () => Promise<void>;
}

/** The real AppModule + pipeline (configureApp), optionally with test-only controllers. */
export async function createTestApp(o: { controllers?: Type[]; imports?: Type[] } = {}): Promise<TestApp> {
  const env = loadEnv();
  const moduleRef = await Test.createTestingModule({
    imports: [AppModule.forRoot(env, o.imports ?? [])],
    controllers: o.controllers ?? [],
  }).compile();
  const app = moduleRef.createNestApplication({ logger: ['error'], rawBody: true });
  configureApp(app, env);
  await app.init();
  const jwt = app.get(JwtService);
  return {
    app,
    prisma: app.get(PrismaService).db,
    http: () => request(app.getHttpServer()),
    tokenFor: (u) => jwt.sign({ sub: u.id, role: u.role, sid: randomUUID() }),
    close: () => app.close(),
  };
}

const tag = () => randomUUID().slice(0, 8);

export async function createUser(prisma: PrismaClient, role: AuthUser['role'] = 'STUDENT', extra: Record<string, unknown> = {}) {
  return withSystem(prisma, 'test-fixture', (tx) =>
    tx.user.create({
      data: {
        email: `${role.toLowerCase()}-${tag()}@test.bd`,
        fullName: `Test ${role}`,
        passwordHash: 'x',
        role,
        emailVerifiedAt: new Date(),
        ...extra,
      },
    }),
  );
}

/** A DRAFT course; the trigger makes the admin its first teacher. */
export async function createCourse(prisma: PrismaClient, adminId: string) {
  return withSystem(prisma, 'test-fixture', (tx) =>
    tx.course.create({ data: { slug: `course-${tag()}`, title: 'Test course', language: 'en', price: 1000, courseAdminId: adminId, createdById: adminId } }),
  );
}

export async function addTeacher(prisma: PrismaClient, courseId: string, userId: string, by: string) {
  return withSystem(prisma, 'test-fixture', (tx) => tx.courseTeacher.create({ data: { courseId, userId, addedById: by } }));
}

export type Persona = 'anon' | 'STUDENT' | 'TEACHER' | 'COURSE_TEACHER' | 'COURSE_ADMIN' | 'PLATFORM_ADMIN';
export const PERSONAS: Persona[] = ['anon', 'STUDENT', 'TEACHER', 'COURSE_TEACHER', 'COURSE_ADMIN', 'PLATFORM_ADMIN'];

/** One user per persona around one course: TEACHER teaches nothing, COURSE_TEACHER teaches the course. */
export async function personas(t: TestApp) {
  const admin = await createUser(t.prisma, 'PLATFORM_ADMIN');
  const courseAdmin = await createUser(t.prisma, 'TEACHER');
  const courseTeacher = await createUser(t.prisma, 'TEACHER');
  const teacher = await createUser(t.prisma, 'TEACHER');
  const student = await createUser(t.prisma, 'STUDENT');
  const course = await createCourse(t.prisma, courseAdmin.id);
  await addTeacher(t.prisma, course.id, courseTeacher.id, courseAdmin.id);
  const users = { STUDENT: student, TEACHER: teacher, COURSE_TEACHER: courseTeacher, COURSE_ADMIN: courseAdmin, PLATFORM_ADMIN: admin };
  const token = (p: Persona) => (p === 'anon' ? undefined : t.tokenFor(users[p]));
  return { course, users, token };
}

/** Role × route matrix: asserts the status each persona gets. */
export async function expectMatrix(
  t: TestApp,
  token: (p: Persona) => string | undefined,
  method: 'get' | 'post' | 'put' | 'patch' | 'delete',
  path: string,
  expected: Record<Persona, number>,
  body?: object,
) {
  const got: Partial<Record<Persona, number>> = {};
  for (const p of PERSONAS) {
    let req = t.http()[method](path);
    const tk = token(p);
    if (tk) req = req.set('authorization', `Bearer ${tk}`);
    got[p] = (await (body ? req.send(body) : req)).status;
  }
  expect(got).toEqual(expected);
}

/** All test requests share 127.0.0.1, so clear rate-limit counters between tests. */
export async function resetRateLimits(t: TestApp) {
  const redis = t.app.get(RedisService).client;
  const keys = await redis.keys('rl:*');
  if (keys.length) await redis.del(...keys);
}

/** The refresh cookie value from a response, or undefined. */
export function refreshCookie(res: { headers: Record<string, unknown> }) {
  const raw = ([] as string[]).concat((res.headers['set-cookie'] as string[] | undefined) ?? []);
  const c = raw.find((h) => h.startsWith('shikhi_rt='));
  return c ? { value: decodeURIComponent(c.split(';')[0].slice('shikhi_rt='.length)), header: c } : undefined;
}

export const bearer = (token: string) => ({ authorization: `Bearer ${token}` });
