1. # **EdTech Platform: Project Documentation**

| Item | Detail |
| ----- | ----- |
| Version | 0.1 (draft) |
| Deadline | 30 November, 2026 |
| Phase | 1, basic release |
| Status | For team review |

1. ## **1\. Project Overview**

   1. ### **1.1 Purpose**

The platform sells online courses. Teachers build courses. Students browse, pay, and learn. The admin runs the platform and tracks growth from social media ads.

2. ### **1.2 Objectives**

1. Let teachers build structured courses with text, PDF, video, images, and quizzes.

2. Let every visitor preview a course before paying.

3. Collect payments in BDT through SSLCommerz.

4. Give the admin control over users and clear analytics.

5. Support Bangla and English on all devices.

### **1.3 Assumptions and Constraints**

1. The platform launches with up to 5 courses and serves up to 50 students at most.

2. Currency is BDT. SSLCommerz is the only payment gateway.

3. The backend uses NestJS.

4. The release is web-only and responsive.

5. Teachers publish without approval in phase 1\.

6. Paid students access the whole course at once.

7. Courses are sold as a one-time purchase. There are no subscriptions.

8. The platform works in English and Bangla. The interface switches between the two languages.

9. The database is MySQL and file storage is Amazon S3.

10. No SMS service is used in phase 1\. The system is built so SMS can be added later.

### **1.6 Stakeholders**

Platform admin, teachers, students, development team.

2. ## **2\. User Roles**

| Role | Description | Created by |
| ----- | ----- | ----- |
| Visitor | Not logged in. Sees overviews and outlines only. | None |
| Student | Registered user. Free access to overviews, full access to purchased courses. | Self-registration |
| Teacher | Builds and edits content in assigned courses. | Platform admin |
| Course Admin | One teacher per course with extra rights over that course. | The course creator. The platform admin can change it |
| Platform Admin (Super Admin) | Manages users, courses, orders, and analytics. Can change the course admin of any course. | System setup |

3. ## **3\. Feature Requirements**

Priority: M \= must have, S \= should have.

1. ### **3.1 Visitor**

| ID | Requirement | Priority |
| ----- | ----- | ----- |
| V-01 | Browse the course catalog with title, teacher, price, and language. | M |
| V-02 | Read the free course overview. | M |
| V-03 | See the full outline titles: chapters, sections, sub-sections. | M |
| V-04 | Open lessons marked as free preview. | S |
| V-05 | Register and log in with email verification. Phone OTP is not in phase 1 and can be added later. | M |

   2. ### **3.2 Student**

| ID | Requirement | Priority |
| ----- | ----- | ----- |
| S-01 | Log in, reset password, edit profile. | M |
| S-02 | Buy a course through SSLCommerz in BDT. Apply a coupon code. | M |
| S-03 | Access all content of a purchased course. | M |
| S-04 | View text, PDF, video, and images. | M |
| S-05 | Take flash quizzes and see the score and past attempts. Quizzes never block progress. | M |
| S-06 | Track progress: mark content complete, see a progress bar, resume where you stopped. | M |
| S-07 | View order history and payment status. | M |

      3. ### **3.3 Teacher**

| ID | Requirement | Priority |
| ----- | ----- | ----- |
| T-01 | Log in with an admin-created account. Change the temporary password at first login. | M |
| T-02 | Create a course: title, overview, thumbnail. | M |
| T-03 | Build the structure: chapters, sections, sub-sections, content. Reorder by drag and drop. | M |
| T-04 | Add text, PDF, video, image, and other files. | M |
| T-05 | Add a flash quiz at the end of a chapter, section, or sub-section. | M |
| T-06 | Save drafts. Publish, update, and delete content without approval. | M |
| T-07 | Soft delete: the admin restores deleted items. | M |
| T-08 | Mark lessons as free preview. | S |
| T-09 | View enrollments and completion for own courses. | S |

      4. ### **3.4 Course Admin (in addition to Teacher rights)**

| ID | Requirement | Priority |
| ----- | ----- | ----- |
| CA-01 | Add and remove teachers on the course. | M |
| CA-02 | Delete or unpublish the whole course. Other teachers lack this right. | M |
| CA-03 | Set the price and create coupons for the course. | S |
| CA-04 | View the change history of the course. | S |

      5. ### **3.5 Platform Admin**

| ID | Requirement | Priority |
| ----- | ----- | ----- |
| A-01 | Create teacher accounts with email and credentials. | M |
| A-02 | Manage teachers and students: view, suspend, reactivate, reset password, control access. | M |
| A-03 | Reassign the course admin, unpublish any course, restore deleted content. | M |
| A-04 | Grant or revoke course access for a student manually. | S |
| A-05 | View orders, payment status, and failed payments. | M |
| A-06 | Manage coupons and record refunds. | S |
| A-07 | View the analytics dashboard (section 3.6). | M |
| A-08 | Record the teacher revenue share per course. | S |

      6. ### **3.6 Analytics**

| \# | Metric | Purpose | Priority |
| ----- | ----- | ----- | ----- |
| 1 | Visits and signups by source (UTM: platform, campaign) | Measure each social platform | M |
| 2 | Time spent on each course page | Measure interest per course | M |
| 3 | Funnel per course: view, signup, checkout, paid | Find where users leave | M |
| 4 | Revenue per course, day, and source | Track sales | M |
| 5 | Cost per acquisition per platform (admin enters ad spend) | Judge ad return | S |
| 6 | Payment failure and abandoned checkout rate | Fix payment problems | M |
| 7 | Completion rate and drop-off by chapter | Improve course quality | S |
| 8 | Quiz pass rate and most failed questions | Improve content | S |
| 9 | Weekly active students | Track engagement | S |
| 10 | Repeat purchase rate | Measure loyalty | S |
| 11 | Teacher activity: courses published, content added | Track supply | S |
| 12 | Search terms used | Find demand for missing courses | S |

      7. ### **3.7 System and Cross-Cutting Requirements**

| ID | Requirement | Priority |
| ----- | ----- | ----- |
| X-01 | SSLCommerz flow: create session, redirect, confirm with IPN and the validation API. Store every attempt, including failed and pending. | M |
| X-02 | Create the enrollment only after server-side payment confirmation. | M |
| X-03 | Serve paid video through signed, expiring URLs. Check access before every file request. | M |
| X-04 | Enforce role-based access on the server, including course-level roles. | M |
| X-05 | Responsive layout on phone, tablet, and desktop. | M |
| X-06 | Capture UTM parameters at first visit and save the source at signup. | M |
| X-07 | Send verification, password reset, and receipt emails. | M |
| X-08 | Keep an audit log of course changes. | S |
| X-09 | HTTPS everywhere and daily database backups. | M |
| X-10 | Support English and Bangla across the interface, emails, and course pages, with a language switcher. Store text as UTF-8 (utf8mb4) and use a Bangla-capable font. | M |
| X-11 | Send messages through a channel interface (email now) so an SMS provider can be added later without changing the calling code. | S |

      8. ### **3.8 Decisions on Open Questions**

| \# | Question | Why it matters | Decision |
| ----- | ----- | ----- | ----- |
| 1 | Purchase model and access duration | Shapes enrollment and pricing | One-time purchase of courses, with lifetime access. |
| 2 | Teacher revenue share and payout method | Needs revenue records from day one | Default accepted: store a rate per course, pay manually. |
| 3 | Video hosting choice | Sets cost and piracy protection | Default accepted: managed video service with signed URLs. |
| 4 | Refund policy | Shapes the payment and enrollment logic | Default accepted: 7-day window, admin processes refunds. |
| 5 | Expected students and courses in six months | Sizes servers and budget | Up to 50 students at most, up to 5 courses. |
| 6 | Confirmation of the proposed tech stack | Locks the build plan | Confirmed with changes: MySQL as the database and Amazon S3 for file storage. No SMS service for now, with room to add one later. See section 4\. |
| 7 | One language per course, or both languages in one course | Changes the content model | The platform supports both English and Bangla. Each course is written in one language. |
| 8 | Is the course creator the course admin? | Defines ownership | The course creator is the course admin. The platform admin (super admin) can change the course admin. |

4. ## **4\. Proposed Tech Stack**

| Layer | Choice | Reason |
| ----- | ----- | ----- |
| Backend | NestJS (TypeScript) | Your choice. Modular structure fits roles, courses, payments, and analytics. |
| API | REST with OpenAPI docs (@nestjs/swagger), DTO validation with class-validator | Simple, well-documented, works with any frontend. |
| Frontend | Next.js (React, TypeScript) | Talks to NestJS over REST. Server rendering gives fast, indexable course pages for ad traffic. |
| UI | Tailwind CSS with a headless component library | Fast, responsive, consistent. |
| Languages (i18n) | next-intl with English and Bangla message files. Noto Sans Bengali font. | Language switcher, translated interface and emails, locale-aware dates and BDT amounts. |
| Forms and data | React Hook Form, Zod, TanStack Query | Reliable forms and cached API calls. |
| Text editor | Tiptap | Teachers write lesson text with formatting. |
| Database | MySQL 8 (InnoDB, utf8mb4) | Relational data suits orders, enrollments, and the course tree. utf8mb4 stores Bangla text correctly. |
| ORM | Prisma | Typed queries and migrations. Supports MySQL. TypeORM is the alternative. |
| Cache and queues | Redis with BullMQ | Email sending, payment retries, analytics rollups. |
| Authentication | Passport JWT, refresh token in httpOnly cookie, argon2 hashing, RBAC guards | Secure sessions and course-scoped permissions. |
| Video | Cloudflare Stream or Bunny Stream (Not yet decided) | Encoding, adaptive streaming, signed URLs. See section 5\. |
| File storage | Amazon S3 with presigned uploads (private bucket) | PDFs, images, attachments. Files stay private and the server issues short-lived presigned URLs. CloudFront can be added later for speed. |
| Payments | SSLCommerz hosted checkout with IPN (Not yet decided) | Required gateway. |
| Email | Amazon SES or Resend. No SMS service in phase 1\. | Transactional messages. Sending goes through a channel interface, so an SMS provider can be added later. |
| Analytics | First-party event tables in MySQL with daily rollups. PostHog optional later. | Full ownership of ad source and time-on-page data. |
| Testing | Jest, Supertest, Playwright (Not yet decided) | Unit, API, and end-to-end tests. |
| DevOps | Docker, GitHub Actions, Caddy or Nginx | Repeatable builds and deploys. |
| Monitoring | Sentry, uptime check | Error and downtime alerts. |
| Repository | pnpm monorepo with Turborepo: apps/api, apps/web, packages/shared | Shared types between backend and frontend. |

For example: Core data entities: User, Course, CourseTeacher, ContentNode, Quiz, Question, QuizAttempt, Order, Payment, Enrollment, Progress, Coupon, AnalyticsEvent, AuditLog. ContentNode stores chapters, sections, sub-sections, and content in one table with a parent id, type, and position.

5. ## **5\. Project Plan**

   1. ### **5.1 Phases**

| Phase | Work | Duration |
| ----- | ----- | ----- |
| 0 | Decisions, wireframes, data model | TBA |
| 1 | Foundation: auth, roles, admin creates teachers | TBA |
| 2 | Course builder: structure, content upload, drafts | TBA |
| 3 | Student experience: catalog, overview, player, quizzes, progress | TBA |
| 4 | Payments: SSLCommerz, orders, coupons, enrollment | TBA |
| 5 | Admin panel and analytics | TBA |
| 6 | Testing, security review, launch | TBA |

      2. ### **5.2 Risks**

| Risk | Response |
| ----- | ----- |
| Video piracy through shared links | Signed, expiring URLs. Add DRM later if needed. |
| Teachers delete content paid students use | Soft delete, audit log, only the course admin removes a course. |
| Lost payment callbacks or mismatched orders | IPN plus validation API plus a scheduled reconciliation job. |
| Unknown video volume | Set upload size limits and give teachers encoding guidance. |

      3. ### 

6. ## **6\. Database Schema**

   7. It will be decided after Friday’s meeting.