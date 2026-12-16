// Creates a PLATFORM_ADMIN (no endpoint creates admins). Safe in production: this is how the first admin is made.
// The temporary password is printed once; it expires in 72 h and must be changed at first login (T-01 rules).
//   VPS:   docker compose run --rm api node scripts/create-admin.mjs <email> "<Full Name>" [en|bn]
//   local: node --env-file=.env scripts/create-admin.mjs <email> "<Full Name>" [en|bn]   (needs `pnpm build` once)
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const { createPrismaClient, withSystem } = require('@shikhi/db')
const { hashPassword, tempPassword } = require('../dist/modules/auth/password.js')
const { loadEnv } = require('../dist/config/env.js')

const TEMP_PASSWORD_HOURS = 72 // same as users.service.ts

const [email = '', fullName = '', preferredLocale = 'en'] = process.argv.slice(2).map((a) => a.trim())
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || !fullName || fullName.length > 120 || !['en', 'bn'].includes(preferredLocale)) {
  console.error('Usage: node scripts/create-admin.mjs <email> "<Full Name>" [en|bn]')
  process.exit(2)
}

const prisma = createPrismaClient(loadEnv().DATABASE_URL)
try {
  // same normalisation as users.service.ts normalizeEmail; the DB trigger fills email_normalized
  if (await prisma.user.findUnique({ where: { emailNormalized: email.toLowerCase() } })) {
    console.error(`A user with ${email} already exists. Nothing changed.`)
    process.exitCode = 1
  } else {
    const password = tempPassword()
    const passwordHash = await hashPassword(password)
    const expiresAt = new Date(Date.now() + TEMP_PASSWORD_HOURS * 3600_000)
    const user = await withSystem(prisma, 'create-admin', (tx) =>
      tx.user.create({
        data: {
          email,
          fullName,
          preferredLocale,
          role: 'PLATFORM_ADMIN',
          passwordHash,
          emailVerifiedAt: new Date(), // created by the operator, who vouches for the address
          mustChangePassword: true,
          tempPasswordExpiresAt: expiresAt,
        },
      }),
    )
    console.log(`Admin created: ${user.email} (${user.id})`)
    console.log(`Temporary password (shown once): ${password}`)
    console.log(`Log in before ${expiresAt.toISOString()} and set a new password.`)
  }
} finally {
  await prisma.$disconnect()
}
