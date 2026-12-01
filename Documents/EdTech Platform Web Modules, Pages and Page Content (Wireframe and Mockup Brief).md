# EdTech Platform: Web Modules, Pages and Page Content (Wireframe and Mockup Brief)

Nov 6, 2026

## 1. Purpose and how to use this brief

This brief lists every page the UI/UX team must wireframe and mock up for Phase 1, split into three iterations (one per user group), with the content each page carries. It is built from Project Documentation v1.1, the Database Design (26 Oct 2026) and the System Architecture (1 Nov 2026). Every page cites the requirement IDs it satisfies, and section 6 checks that no requirement is left without a page.

| Iteration | Audience | App area (from the architecture) | Roles in the documents |
| --- | --- | --- | --- |
| 1. Public site and learning app | Visitors and students | `(public)`, `(learn)`, account, checkout | Visitor, Student |
| 2. Studio | Teachers and course admins | `/studio` | Teacher, Course Admin |
| 3. Admin console | Admin and super admin | `/admin` | Platform Admin (Super Admin) |

**How each page entry reads:** page ID (W1-xx, W2-xx, W3-xx) and route, then purpose, content blocks from top to bottom, actions and states, and the requirement IDs covered.

**Markers used:**

- **M / S** = must have / should have, copied from the documents.
- **NEW** = proposed here, not in the documents. Each NEW item needs a client decision before it is mocked up for build (see section 7).
- **Q#** = points to an open question in section 7.

**Scope guardrails from the documents:** launch size is up to 5 courses and 50 students. Currency is BDT only, payments are SSLCommerz only, and the release is web-only and responsive. Each course is written in one language, and the interface switches between English and Bangla. There is no SMS, no subscription, and no teacher approval step before publishing.

## 2. Shared foundations (all three iterations)

These rules and components apply everywhere, so design them once as a kit before the page mockups start.

### 2.1 Page shells

| Shell | Used by | Contents |
| --- | --- | --- |
| Public shell | Iteration 1 public pages | Header: logo, Courses, Teachers (NEW), search box, EN / বাংলা switcher, Log in and Sign up (or avatar menu once signed in). Footer: About, Contact, Terms, Privacy, Refund policy, switcher, social links. |
| Learning shell | Course player | Slim top bar (back to My learning, course title, progress), collapsible outline sidebar, content area, previous and next buttons. |
| Account shell | Profile, orders | Public header plus a left tab list: My learning, Orders, Profile. |
| Studio shell | Iteration 2 | Left nav (Dashboard, My courses, Media library), top bar with course switcher, role badge (Teacher or Course Admin), language switcher. |
| Admin shell | Iteration 3 | Left nav grouped by People, Courses, Money, Analytics, System. Top bar with global search (user email, order number such as ORD-2026-000123), alerts count, language switcher. |

### 2.2 Bilingual rules (X-10)

- Switcher on every page. The language sits in the URL (`/en`, `/bn`), so ad links keep their language.
- Bangla text runs longer and breaks differently. Mock up every key page in both languages, not only English with a Bangla label.
- Use the Noto Sans Bengali font. Dates show in Asia/Dhaka time. Amounts show as `৳ 1,000` in Bangla and `BDT 1,000` in English.
- Each course has one language (badge on every course card and page). The catalog gets a language filter. Course content is never auto-translated.
- Emails (verification, reset, receipt, refund notice, teacher welcome) need both language versions. Design them as templates in the same kit (Q9).

### 2.3 Responsive rules (X-05)

- Deliver phone (about 390 px), tablet (about 768 px) and desktop (about 1280 px) for the key pages. Key pages are marked **KEY** in the page lists below.
- The studio drag-and-drop tree and the admin data tables are hard on phones. This brief assumes they work fully on tablet and desktop, and degrade to a stacked, read-and-manage view on phone (Q8).

### 2.4 Reusable components

| Component | Notes for design |
| --- | --- |
| Course card | Thumbnail, title, teacher, language badge, price (or Free), progress bar when enrolled, Draft or Unpublished badge in the studio only. |
| Price block | Price, coupon field, discount line, total. Shows the gateway minimum rule (a total of 1 to 9 BDT is refused). |
| Outline tree | Chapter, section, sub-section, lesson and quiz icons. Read-only for visitors and students (lock icon on paid items, play icon on free previews). Editable with drag handles in the studio. |
| Progress bar | Percentage plus lessons done out of total. |
| Status badges | Order: Pending, Paid, Expired, Cancelled, Partially refunded, Refunded. Payment: Initiated, Validated, Failed, On hold, Duplicate. Course: Draft, Published, Unpublished. Media: Uploading, Processing, Ready, Failed. Account: Active, Suspended, Deactivated. |
| Data table | Search, filters, column sort, pagination, row actions, export-ready layout. Used all over the admin console. |
| Confirm dialog | Plain-language consequence, optional reason field (required for refund override, suspend, manual grant). |
| Message system | Inline field errors, toast, and a banner. Every database rule error (for example `COUPON_EXHAUSTED`, `ALREADY_ENROLLED`, `MEDIA_NOT_READY`) needs a friendly English and Bangla message. Treat the list as a copy deck (Q10). |
| Stale-edit dialog | Appears when two teachers edit the same draft: "This item changed. Reload to see the latest." |
| Upload widget | Drag area, file type and size limit text, progress bar, retry, processing state for video. |
| Media players | Video player (signed URL, adaptive quality), PDF viewer, image viewer. A banner appears when the video host is down. |
| Email verification banner | Shown to signed-in users who have not verified. It explains that buying needs a verified email. |

### 2.5 States every page needs

Loading skeleton, empty state, error with retry, no permission (shown as 404 for any area above the user's role, see 2.6), not found (404), server error (500), session expired (silent refresh, then back to login), and offline notice. List pages also need a filtered-to-zero state.

### 2.6 Role hierarchy and visibility

The hierarchy is Admin and Super Admin above Teachers, and Teachers above Students and Visitors. A higher role can open the interface of every lower role. A lower role can never see, reach or sense a higher one. The first draft of this brief broke this rule in a few places (a 403 page, an "admin" wording, visible disabled buttons), and they are now fixed.

| Role | Public site and learning app | Studio | Admin console |
| --- | --- | --- | --- |
| Visitor | Public pages only | Not visible | Not visible |
| Student | Yes | Not visible | Not visible |
| Teacher | Yes, as a student view | Yes | Not visible |
| Platform Admin (Super Admin) | Yes, as a student view | Yes, as a teacher view | Yes |

**Rules for every page and email:**

1. **No trace below.** Visitors and students never meet a link, menu item, button, banner, footer link, search result, help text or email that names or points to the studio or the admin console. The login page has no "Teacher login" link and no role picker. The public site contains no studio or admin wording at all.
2. **A view switcher only for those who can use it.** The avatar menu is the only place it lives. Students and visitors see Log in, or My learning, Orders, Profile and Log out, nothing more. A teacher also sees **Studio** and **Student view**. An admin also sees **Admin console**, **Studio view** and **Student view**. Mock up the menu in these three versions. The switcher changes the interface, not the account, and it is not impersonation of another user (Q24).
3. **A way back.** Whenever a teacher or admin looks at a lower view (preview, student view), a banner with a button returns them to their own area. Only they ever see that banner.
4. **Hidden addresses behave like unknown addresses.** Studio and admin addresses show the ordinary 404 page to visitors and students, and admin addresses show it to teachers. Never a "no permission" page, and never a login redirect that gives the address away. Teachers reach the studio through the normal login, which sends each role to its own area.
5. **Wording.** Visitors and students read "our team" or "support", never "admin". Teachers may read "platform administrator" as a person to contact, with no link into the admin console.
6. **Teacher versus course admin follows the same rule.** Tabs and buttons that only a course admin can use (Team, Pricing and coupons, History, Settings, Publish course) are not drawn at all for a teacher who is not the course admin. No greyed-out buttons and no tooltips explaining why.
7. **Emails** to a lower role never link into a higher area. The teacher welcome email links to the normal login page.
8. **Build note for developers.** Studio and admin screens load only for the allowed roles and stay out of the sitemap and search engines.

## 3. Iteration 1: Visitors and Students

Iteration 1 has 31 deliverables in six modules. The public course page (W1-04) is the most important screen, because social-media ads land on it and the admin measures views, signups and payments from it (analytics metrics 1 to 4).

| Module | Pages | Who sees it |
| --- | --- | --- |
| A. Discovery | W1-01 to W1-07: home, catalog, search, course page, free preview, teachers directory, teacher profile | Visitor and student |
| B. Sign-up and access | W1-08 to W1-14: sign up, check email, verify result, log in, forgot password, reset password, suspended account | Visitor |
| C. Account | W1-15 to W1-17: profile, order history, order detail and receipt | Student |
| D. Checkout | W1-18 to W1-20: checkout, redirect screen, payment result | Student |
| E. Learning | W1-21 to W1-26: My learning, course home, lesson player, quiz intro, quiz in progress, quiz result | Enrolled student |
| F. Site and system | W1-27 to W1-31: About, Contact, legal pages, error pages, transactional emails | Everyone |

### Module A. Discovery

#### W1-01 Home (KEY)

- **Route and requirements:** `/[locale]` · V-01, X-05, X-10
- **Purpose:** explain what the platform is in five seconds and push visitors to a course.
- **Content, top to bottom:** hero with one-line promise, search box and a "Browse courses" button; course grid (launch has at most 5 courses, so show them all, no carousel); "How it works" in three steps (preview free, pay in BDT, learn at your pace); teachers strip (NEW, Q2); student reviews (NEW, Q3); trust row (secure SSLCommerz payment, lifetime access, 7-day refund window); short FAQ; closing sign-up banner; footer.
- **States:** for a signed-in student, a "Continue learning" bar with the last lesson sits above the hero. Empty catalog state ("Courses are coming soon") for the day before the first course publishes.
- **Open point:** who controls hero text and featured courses (Q15)?

#### W1-02 Course catalog (KEY)

- **Route and requirements:** `/courses` · V-01
- **Content:** page title; filter bar (language English or Bangla, price Free or Paid, teacher); sort (newest, price low to high); result count; course cards showing title, teacher, price and language, which are exactly the four fields V-01 names. Add thumbnail and a progress bar for courses the student owns.
- **States:** filters collapse into a drawer on phone; zero results with a "Clear filters" button; owned courses show "Continue" instead of the price.

#### W1-03 Search results

- **Route and requirements:** `/search?q=` · analytics metric 12 (search terms)
- **Content:** search box with the query, result count, course cards (same card as W1-02), "did you mean" is not needed at this size.
- **States:** zero results is the important state, because it feeds the "demand for missing courses" metric. Show a friendly message, the full catalog below it, and the optional "Tell us what you want to learn" link to Contact (NEW).

#### W1-04 Course page (KEY, ad landing page)

- **Route and requirements:** `/courses/[slug]` · V-02, V-03, V-04, S-02, X-06, analytics metrics 2 and 3
- **Content, top to bottom:** breadcrumb; title; language badge; short overview line; thumbnail or promo image; teachers with avatars linking to W1-07 (NEW link); price block with one primary button (Buy now) and a "Have a coupon?" link that goes to checkout; "This course includes" counts (chapters, lessons, videos, PDFs, quizzes) calculated from the outline; free course overview in rich text (V-02); **full outline accordion** with chapter, section and sub-section titles (V-03), where free-preview lessons carry a play icon and are clickable (V-04) and paid lessons carry a lock; teacher bios; student reviews with average rating (NEW, Q3); lifetime access and 7-day refund notes; FAQ; related courses.
- **Sticky buy bar** on phone and tablet so the button is always reachable.
- **Visitor, student and owner variants:** visitor sees Buy now, and clicking it goes to login or sign-up and returns to checkout. A student who has not bought sees the same page. An enrolled student sees "Go to course", progress and Resume instead of the price. A teacher or admin sees a "Preview mode" banner and a draft badge when the course is unpublished, plus a button back to their own area that no one else sees (see 2.6).
- **Other states:** unpublished course shows "No longer on sale" to its students and a 404 to everyone else. The page must stay a single clear path to purchase, because the funnel metric counts view, signup, checkout and paid.

#### W1-05 Free preview lesson

- **Route and requirements:** `/courses/[slug]/preview/[nodeId]` · V-04 (S)
- **Content:** the lesson in the same layout as the player (W1-23) with the outline on the side. Locked items show a lock. A banner reads "You are previewing this course. Buy to unlock everything", with a Buy button.
- **States:** clicking a locked item opens a paywall dialog (price, Buy now, Log in). Media loads through a signed link, so show a short loading state and an "expired, reload" state.

#### W1-06 Teachers directory (NEW, Q2)

- **Route:** `/teachers`
- **Content:** grid of teacher cards (photo, name, one-line headline, number of published courses), search by name.
- **Note:** the documents list the teacher name on course cards but define no teacher profile fields. The user asked for a teacher list, so it is drafted here and needs a decision on bio, photo and headline fields.

#### W1-07 Teacher profile (NEW, Q2)

- **Route:** `/teachers/[id]`
- **Content:** photo, name, headline, bio, courses taught (course cards), total students only if the admin agrees to show it. No contact details.

### Module B. Sign-up and access

#### W1-08 Sign up (KEY)

- **Route and requirements:** `/register` · V-05, X-06, X-10
- **Content:** full name; email; password with strength meter and the rule "at least 10 characters, not a common password"; consent line linking Terms and Privacy; interface language (defaults to the current one and saves as the user's language for emails); Sign up button; link to Log in. There is no phone field and no social login in Phase 1.
- **States:** email already registered (offer Log in and Forgot password); field errors; button loading. UTM source is captured silently and needs no field.

#### W1-09 Check your email

- **Route and requirements:** `/verify` (pending) · V-05, X-07
- **Content:** "We sent a link to name@email.com"; Resend button with a countdown (only one live link exists at a time); "Wrong email? Change it"; open-mail shortcuts for common providers; a note that the link works for 24 hours.

#### W1-10 Verify result

- **Route and requirements:** `/verify?token=` · V-05
- **Variants:** success ("Email verified", button to continue to the course they wanted or to My learning); link expired (Resend); already verified; too many attempts (locked, try later).

#### W1-11 Log in (KEY)

- **Route and requirements:** `/login` · S-01, V-05, T-01
- **Content:** email, password with show toggle, Forgot password link, Sign up link, Log in button. It returns the user to the page they came from (for example checkout).
- **One login for all roles.** After login: students go to My learning, teachers to the studio (or to the forced password change, see W2-01), admins to the admin console. The login page itself shows no teacher or admin wording, links or role picker.
- **States:** wrong credentials; account locked for 15 minutes after 5 failures, with a visible countdown; suspended account goes to W1-14; unverified email (Q5).

#### W1-12 Forgot password

- **Route and requirements:** `/forgot` · S-01, X-07
- **Content:** email field, Send link button, confirmation "If this email exists, we sent a link" (same message either way, so accounts cannot be guessed).

#### W1-13 Reset password

- **Route and requirements:** `/reset?token=` · S-01
- **Content:** new password and confirm, strength meter, rules, Save button. Success goes to Log in with a notice that other devices were signed out. An expired or used link offers a new request.

#### W1-14 Account suspended

- **Route and requirements:** shown after login attempt · A-02
- **Content:** plain message that the account is suspended, the support email, and a Log out button. No course access.

### Module C. Account

#### W1-15 Profile

- **Route and requirements:** `/account/profile` · S-01
- **Content:** photo (optional), full name, email with the warning "Changing your email means you must verify the new one", interface language, change-password block (current password, new password), Save button.
- **Open point:** phone number field (Q14). The database stores a phone, but phone verification is not in Phase 1.

#### W1-16 Order history

- **Route and requirements:** `/account/orders` · S-07
- **Content:** table or card list with order number (ORD-2026-000123), date, course, amount paid, order status badge and payment status badge; filter by status; row opens W1-17. A pending order shows "Resume payment" until it expires.
- **States:** empty ("No orders yet" with a Browse courses button).

#### W1-17 Order detail and receipt

- **Route and requirements:** `/account/orders/[id]` · S-07, X-07
- **Content:** order number and date; course; price, coupon and discount, total; each payment attempt with time and status (so a student can see a failed try followed by a success); refund status and refunded amount if any; "Go to course" button when access is active; "Print or save receipt" (NEW, matches the emailed receipt); help line with support email and the refund window (Q4).

### Module D. Checkout

#### W1-18 Checkout (KEY)

- **Route and requirements:** `/checkout/[slug]` · S-02, X-01, X-02
- **Content:** order summary card (thumbnail, title, teacher, language); price; coupon field with Apply and Remove; discount line; **total in BDT**; consent checkbox for Terms and the 7-day refund policy; the primary "Pay with SSLCommerz" button; a short note that payment happens on the secure SSLCommerz page and that access starts only after the payment is confirmed.
- **Free course or 100% coupon:** the button becomes "Enroll for free" and the student gets access at once, with no payment step.
- **Blocked or special states, each needs a design:** email not verified (banner with Resend, button disabled); already enrolled (redirect to course); a teacher buying their own course (blocked with a message); price changed while the page was open ("The price changed, please review" and reload); course no longer on sale; a pending order already exists ("Resume payment"); coupon errors (unknown, expired, paused, wrong course, usage limit reached, already used by you, below minimum); total left between 1 and 9 BDT (refused, because the gateway minimum is 10); too many payment attempts on one order.
- **Behaviour note for design:** the button disables after one click, so the double-click case never creates two orders.

#### W1-19 Redirect screen

- **Route and requirements:** transient · X-01
- **Content:** "Taking you to the secure payment page…", spinner, "Please do not close this window". Shown for a few seconds before the SSLCommerz page.

#### W1-20 Payment result (KEY, six variants)

- **Route and requirements:** `/checkout/result` · X-01, X-02, X-07
- **Rule that drives the design:** the browser never tells the system that a payment worked. The page asks the server and shows what it finds.

| Variant | What the student sees | Buttons |
| --- | --- | --- |
| Confirming | "We are confirming your payment…" with a spinner. Refreshes itself. | None |
| Success | Course, amount, order number, "A receipt was emailed to you". | Start learning, View order |
| Pending too long | "Your payment is received and waiting for bank confirmation. We will email you. You do not need to pay again." | View orders, Back to home |
| Failed | Plain reason, no technical codes. | Try again (a new attempt on the same order), Back to course |
| Cancelled | "You cancelled the payment. Your order is saved for a short time." | Resume payment, Back to course |
| Under review | "Your payment is being reviewed. We will email you soon." | View orders |

- **Also needed:** "Expired order" (start again) and "You already own this course" (a second payment is refunded by our team) as short variants.

### Module E. Learning

#### W1-21 My learning (KEY)

- **Route and requirements:** `/account` (My learning tab) · S-03, S-06
- **Content:** greeting; "Continue where you stopped" card for the last lesson (course, lesson title, a Resume button); enrolled course cards with progress bar and percent; completed courses marked.
- **States:** empty ("You have no courses yet", Browse courses); refunded courses shown as "Access ended" with a link to the order.

#### W1-22 Course home (enrolled)

- **Route and requirements:** `/learn/[slug]` · S-03, S-06, S-05
- **Content:** title, progress bar and "12 of 30 lessons done", big Resume button; two tabs, Content and Overview. The Content tab shows the full outline with a tick per completed lesson, chapter-level progress, and quiz score badges. The Overview tab shows the course overview and teacher info.
- **States:** at 100% a completion panel ("You finished this course"; certificate is NEW, Q7). If lessons were added later, progress recalculates and the panel returns to in-progress.

#### W1-23 Lesson player (KEY)

- **Route and requirements:** `/learn/[slug]/[nodeId]` · S-03, S-04, S-06, X-03
- **Layout:** top bar; outline sidebar (drawer on phone) with ticks and the current item highlighted; main content area; bottom bar with Previous, Mark complete, Next.
- **Content by type:** text lesson as formatted rich text; video in the host's player with adaptive quality and a "Continue from 12:30" prompt; PDF in an embedded viewer; images in a viewer with zoom; "Other files" list for attachments. Download buttons depend on a client decision (Q17).
- **Progress:** "Mark as complete" toggle, automatic position saving, a small saved indicator.
- **States:** media still processing; signed link expired (silent reload, then a retry button); video host down (banner, rest of the page works); access ended after a refund; lesson removed by the teacher while open.

#### W1-24 Quiz intro and past attempts

- **Route and requirements:** `/learn/[slug]/[nodeId]` (quiz node) · S-05
- **Content:** quiz title, number of questions, attempts used and attempts allowed, best score, list of past attempts (date, score), Start or Retry button, and a visible **"Skip for now"** link, because quizzes never block progress.
- **States:** attempts used up (Start disabled with the reason); an unfinished attempt ("Resume attempt").

#### W1-25 Quiz in progress (KEY)

- **Route and requirements:** same route, attempt state · S-05
- **Content:** progress dots, one question per screen, single-choice radio buttons or multiple-choice checkboxes, Previous and Next, Submit on the last question, Save and exit. Answers autosave.
- **States:** leave-page confirmation; connection lost notice.

#### W1-26 Quiz result

- **Route and requirements:** same route, finished state · S-05
- **Content:** score as a number and a bar, pass or fail only if the teacher sets a pass mark (Q17), per-question review showing the student's answer and the correct one, Retry button (if attempts remain), Continue to next lesson.

### Module F. Site and system

#### W1-27 About

- **Content:** mission, who the teachers are, how the platform works, contact link. Simple text page.

#### W1-28 Contact

- **Content:** support email, response time, optional short form (NEW, the documents describe only email). Social links.

#### W1-29 Legal pages

- **Pages:** Terms of use, Privacy policy, Refund policy (one template, three pages).
- **Content:** the client supplies the text (Q12). The refund page states the 7-day window and how a refund is requested. Payment gateways commonly expect these three pages and a contact page on the live site, so confirm with SSLCommerz before launch.
- **Also:** a small first-visit notice about the analytics cookie (NEW).

#### W1-30 Error and maintenance pages

- **Pages:** 404 not found, 500 server error, maintenance. There is no public 403 page: a visitor or student who opens a studio or admin address sees the same 404 as for any unknown address (see 2.6). Each has a friendly line, a link home and a link to the catalog.

#### W1-31 Transactional emails (design as templates, Q9)

- **Student emails:** verification link, password reset link, order receipt, refund notice. Each in English and Bangla, with the same header, button style and footer.

## 4. Iteration 2: Teachers and Course Admins (Studio)

Iteration 2 has 22 deliverables in five modules. Teachers and course admins share one studio. The course admin (the course creator, one per course) sees extra tabs and buttons on the same screens, so design the screens once with role-based sections instead of two separate apps. Teachers work without any approval step, so the studio must make draft versus live very clear to protect paying students.

| Module | Pages | Who sees it |
| --- | --- | --- |
| A. Access and home | W2-01 to W2-04: first login, dashboard, my courses, create course | Teacher, course admin |
| B. Course workspace | W2-05 to W2-13: workspace shell, details, outline builder, lesson editor, upload panel, media library, quiz editor, preview as student, deleted items | Teacher, course admin |
| C. Course admin tools | W2-14 to W2-17: team, pricing and coupons, publish and delete, change history | Course admin only |
| D. Insight and account | W2-18 to W2-20: students and completion, earnings, teacher account | Teacher, course admin |
| E. Help and emails | W2-21 to W2-22: upload guide, teacher emails | Teacher, course admin |

### Who can do what inside a course

| Capability | Requirement | Teacher | Course admin |
| --- | --- | --- | --- |
| Create a course (the creator becomes its course admin) | T-02, Decision 8 | Yes | Yes |
| Build structure, add content, reorder, save drafts | T-03, T-04, T-06 | Yes | Yes |
| Add quizzes, mark free previews | T-05, T-08 | Yes | Yes |
| Publish, update and delete lessons and chapters (soft delete) | T-06, T-07 | Yes | Yes |
| View enrollments and completion | T-09 | Yes | Yes |
| Add or remove teachers on the course | CA-01 | No | Yes |
| Publish, unpublish or delete the whole course | CA-02 | No | Yes |
| Set price, create coupons | CA-03 | No | Yes |
| View change history | CA-04 | No | Yes |
| Restore deleted items | T-07, A-03 | No (request only, Q13) | No (request only, Q13) |
| Change who the course admin is | A-03 | No | No (platform admin only) |

Tabs and buttons a teacher cannot use are not drawn at all: no disabled placeholders and no hint that they exist (see 2.6).

### Module A. Access and home

#### W2-01 First login and password change

- **Route and requirements:** `/first-login` · T-01
- **Content:** welcome line with the teacher's name; explanation that the password from the admin is temporary and expires 72 hours after the account was created; new password, confirm password, rules (at least 10 characters, not common), strength meter; Save and continue button.
- **States:** temporary password expired ("Ask the platform admin for a new one"); success goes to the dashboard. The login page (W1-11) sends every teacher here until the password is changed.

#### W2-02 Studio dashboard

- **Route and requirements:** `/studio` · T-09, T-06
- **Content:** greeting; "Create course" button; summary cards (my courses, total students, average completion); course cards with status, students and last edited; "Needs attention" list (lessons with unpublished changes, videos that failed processing, quizzes that are not valid); recent activity from the change log (S).
- **States:** brand-new teacher with no course (large empty state, "Create your first course").

#### W2-03 My courses

- **Route and requirements:** `/studio/courses` · T-02, T-06
- **Content:** list with thumbnail, title, language badge, status badge (Draft, Published, Unpublished), my role on the course (Course admin or Teacher), students, last edited; filters for status and role; search; Create course button; link to Deleted items.

#### W2-04 Create course

- **Route and requirements:** `/studio/courses/new` · T-02
- **Content:** short form with title, language (English or Bangla, one only), overview (rich text, shown free to visitors), thumbnail upload (image only, with crop and size guidance), and the web address (slug) generated from the title. A note says "You will be the course admin of this course." Buttons: Save draft, Save and start building.
- **States:** the course stays a draft and is invisible to the public. Whether language can change after saving needs a decision (Q18).

### Module B. Course workspace

#### W2-05 Workspace shell

- **Route and requirements:** `/studio/courses/[id]/...` · T-03, CA-01 to CA-04
- **Content:** header with course title, status badge, "Saved" indicator, **Preview as student** button, and for the course admin a **Publish course** button. Tabs: Content, Details, Students, and for the course admin also Team, Pricing and coupons, History, Settings.
- **States:** a conflict banner when another teacher saves the same item ("This item changed, reload").

#### W2-06 Course details

- **Route and requirements:** `.../details` · T-02
- **Content:** title, overview editor (same rich text tools as the lesson editor), thumbnail replace, language, slug with the warning "Changing the address keeps the old link working through a redirect", Save button with last-saved time.

#### W2-07 Outline builder (KEY)

- **Route and requirements:** `.../content` · T-03, T-05, T-06, T-07, T-08
- **Content:** a tree of chapters, sections, sub-sections, lessons and quizzes. Each row has a drag handle, an icon by type, an editable title, status chips (Draft, Live, "Live with unpublished changes"), a free-preview toggle for lessons, a menu (Edit, Add below, Delete) and expand or collapse. Add buttons appear at the right level: Add chapter at the bottom; Add section inside a chapter; Add sub-section inside a section; Add lesson or Add quiz inside any of the three.
- **Structure rules to show visually:** chapters only at the top, sections only inside chapters, sub-sections only inside sections, lessons and quizzes inside any of those, three levels deep at most. A drop that breaks a rule shows a red "not allowed" target. Reordering saves with one move and also works from the keyboard and on touch.
- **Side panel:** counts (chapters, lessons, quizzes), and a checklist of problems (empty chapter, lesson with no published version, video still processing, quiz not valid).
- **States:** empty course ("Add your first chapter"); delete confirmation that names how many items inside will also be deleted and says an admin can restore them.

#### W2-08 Lesson editor (KEY)

- **Route and requirements:** `.../lessons/[nodeId]` · T-04, T-06, T-08
- **Content:** breadcrumb (chapter, section); title; **rich text editor** with headings, bold, italic, lists, links, quotes and tables; a media block where the teacher picks Video, PDF or Image and uploads through W2-09; "Other files" attachments list; free-preview toggle.
- **Draft versus live:** a status bar shows "Editing draft. Live version published 3 Nov" and offers Save (autosave runs too), Preview as student, **Publish lesson**, and see published versions. Publishing replaces the live version at once, so the confirmation says students will see it immediately.
- **States:** publish blocked with a clear list when media is not ready, a video is still processing, or the file belongs to another course; stale-edit conflict dialog; autosave failure banner.
- **Open point:** one main media item per lesson plus attachments is assumed from the data model (Q19).

#### W2-09 Upload panel

- **Route and requirements:** dialog inside W2-08 · T-04, X-03, risk "unknown video volume"
- **Content:** drag-and-drop area; allowed file types and maximum size shown before choosing; progress bar with cancel; for video a second step "Processing…" that can take minutes; Ready, Failed (with Retry) and Replace states; link to the upload guide (W2-21).

#### W2-10 Media library (NEW)

- **Route:** `/studio/courses/[id]/media`
- **Content:** files used in this course with name, type, size, status, where it is used, uploaded by and date; preview; Delete (blocked with "Used in 2 live lessons" when in use).
- **Why:** the system blocks deleting a file a live lesson uses, so teachers need a place to see why.

#### W2-11 Quiz editor (KEY)

- **Route and requirements:** `.../quizzes/[nodeId]` · T-05
- **Content:** quiz title; settings (attempt limit, pass mark; Q17); question list with drag reorder; each question has text, type (single answer or multiple answers), 2 or more options, the correct option(s) marked, and an optional explanation (Q17); Add question; a validation panel ("Question 3 needs exactly one correct answer"); Preview quiz; Publish.
- **Notes:** a short banner reminds teachers that quizzes never block a student's progress. Deleting a question that students already answered is a soft delete, so past attempts stay intact. Teacher previews are excluded from quiz statistics, which the preview banner states.

#### W2-12 Preview as student (mode)

- **Route:** reuses the Iteration 1 course page, player and quiz screens with a banner.
- **Content:** top banner "Preview mode. Your progress and quiz attempts are not counted", an Exit preview button, and a switch between "as visitor" and "as paid student".

#### W2-13 Deleted items

- **Route and requirements:** `.../deleted` · T-07
- **Content:** list of deleted chapters, sections, lessons and questions with who deleted them, when, and how many items came with them; status "Restore requested" or "Restored". Teachers cannot restore, only the platform admin can. A "Request restore" button is proposed (NEW, Q13).

### Module C. Course admin tools

#### W2-14 Team

- **Route and requirements:** `.../team` · CA-01, A-03
- **Content:** list of teachers on the course with photo, name, email and role (the course admin carries a badge); Add teacher (search among existing teacher accounts); Remove with confirmation. The course admin cannot be removed. A note says "To make someone else the course admin, ask the platform admin". Teachers cannot create accounts, so the add dialog links to "Ask the platform admin to create a new teacher".

#### W2-15 Pricing and coupons

- **Route and requirements:** `.../pricing` · CA-03 (S)
- **Price block:** price in BDT, with 0 meaning free, and the rule that a paid price below 10 BDT is refused because of the gateway minimum. A note says the public page refreshes within minutes.
- **Coupon list:** code, discount (percent or fixed amount), uses and limit, per-student limit, minimum order, expiry, status (Active or Paused); Create coupon button.
- **Coupon form:** code, type, value, usage limit, per-student limit, minimum order, start and end dates.
- **Rules to show:** a used coupon cannot be edited, only paused or given a higher limit. A coupon that would leave 1 to 9 BDT to pay is refused. Teachers can create coupons only for their own course, never platform-wide.

#### W2-16 Publish, unpublish and delete course

- **Route and requirements:** `.../settings` · CA-02
- **Publish:** a checklist (at least one published lesson, valid price, thumbnail, overview) and a Publish button; the checklist explains each missing item.
- **Unpublish:** explains that the course disappears from the catalog and sales stop, while students who already bought keep access.
- **Delete:** a red zone. Deletion is blocked while any student has access, and the message suggests Unpublish. When allowed, the user types the course name to confirm.
- **States:** all three actions are visible to the course admin only.

#### W2-17 Change history

- **Route and requirements:** `.../history` · CA-04 (S), X-08
- **Content:** a timeline filtered by date, person and type (course edited, lesson published, price changed, teacher added or removed, item deleted or restored). Each row shows who, when and what changed, with before and after values for fields like title and price. Lesson text is not stored in history, so a row reads "Content changed. See published versions" with a link.

### Module D. Insight and account

#### W2-18 Students and completion

- **Route and requirements:** `.../students` · T-09 (S)
- **Content:** summary cards (students enrolled, average progress, finished the course); table with student name, enrolled date, progress percent, last activity, finished date; search and sort. A completion-by-chapter chart is an optional extra (NEW), showing where students stop.
- **Privacy point:** whether teachers see student emails needs a decision (Q20).

#### W2-19 Earnings (NEW, Q6)

- **Route:** `/studio/earnings`
- **Content:** per course: revenue share rate, amount earned, amount paid out, balance; payout history with date, amount and reference. A note says payouts are made manually by the platform.
- **Why:** the system records teacher shares from day one (A-08), but the documents give teachers no screen for them.

#### W2-20 Teacher account

- **Route and requirements:** `/studio/account` · T-01, S-01
- **Content:** photo, name, headline and bio (NEW fields, shown on W1-07, Q2), language, change password.

### Module E. Help and emails

#### W2-21 Upload and encoding guide

- **Route and requirements:** `/studio/help/uploads` · risk table "unknown video volume"
- **Content:** accepted file types, size limits per type, recommended video format, resolution and length, how long processing takes, tips for PDFs and images, and a contact line. Also shown as a short "Tips" link inside W2-09.

#### W2-22 Teacher emails

- **Templates:** welcome email with the temporary password and the 72-hour warning (sent when the platform admin creates the account), password reset, and a "you were added to a course" notice (NEW). English and Bangla.

## 5. Iteration 3: Admin and Super Admin (Admin console)

Iteration 3 has 27 deliverables in seven modules. The documents define one admin role, the Platform Admin (also called Super Admin), so this iteration is designed for that single role. If a separate, lower "Admin" tier is wanted, the screens split as proposed in Q1. Admin screens are data-heavy, so design a strong table, filter and detail-page pattern first and reuse it everywhere.

| Module | Pages | Main requirements |
| --- | --- | --- |
| A. Overview | W3-01 dashboard | A-07 |
| B. People | W3-02 to W3-04: users list, user detail, create teacher | A-01, A-02 |
| C. Courses | W3-05 to W3-07: courses list, course detail, deleted items and restore | A-03, T-07 |
| D. Enrollments | W3-08 enrollments and manual access | A-04 |
| E. Money | W3-09 to W3-16: orders, order detail, payment review, refunds, coupons, revenue shares, teacher balances and payouts, ledger | A-05, A-06, A-08 |
| F. Analytics | W3-17 to W3-21: overview, acquisition and ad spend, course performance, sales and payment health, engagement and demand | A-07, section 3.6 |
| G. System | W3-22 to W3-27: platform settings, audit log, background jobs, access monitoring and email delivery, admin account, admin emails | X-04, X-08, X-09 |

### Module A. Overview

#### W3-01 Dashboard (KEY)

- **Route and requirements:** `/admin` · A-07, A-05
- **Content:** date range picker (today, 7 days, 30 days, custom); KPI tiles (revenue, paid orders, new signups, visits, payment failure rate), each with change against the previous period; a revenue-over-time chart; top courses by revenue; top sources by signups; and a **"Needs attention" panel** with counts that link to the work: payments under review, duplicate payments to refund, refund requests open, failed background jobs, ledger differences.
- **States:** no data yet (day-one empty state with a hint to share an ad link with UTM tags).

### Module B. People

#### W3-02 Users list

- **Route and requirements:** `/admin/users` · A-02
- **Content:** tabs for Students, Teachers and Admins; search by name or email; filters for status (Active, Suspended, Deactivated), email verified, signup source; columns for name, email, role, status, signup date, source, courses owned or taught; row actions (View, Suspend, Reset password); Create teacher button on the Teachers tab.

#### W3-03 User detail (KEY)

- **Route and requirements:** `/admin/users/[id]` · A-02, A-04, X-08
- **Content:** profile header with status badge; tabs for Overview, Courses (enrolled, or taught with role), Orders, Sign-in activity (logins, failures, lockouts), History (changes made to this account).
- **Actions, each with a confirm dialog and a reason field:** Suspend (explains that all sessions end now), Reactivate, Reset password (sends a reset email, or issues a new temporary password for a teacher), Grant or revoke course access (W3-08), Deactivate and remove personal data (keeps orders for accounting).
- **Guards to show:** the last platform admin cannot be suspended or demoted; a teacher who still has courses cannot be changed to a student.

#### W3-04 Create teacher account (KEY)

- **Route and requirements:** `/admin/teachers/new` · A-01, T-01, X-07
- **Content:** full name, email, interface language, temporary password (generated, shown once, copy button) with the note "Expires in 72 hours; the teacher must change it at first login", optional headline and bio, and a "Send welcome email" switch. Confirmation screen repeats what was created.
- **States:** email already used.

### Module C. Courses

#### W3-05 Courses list

- **Route and requirements:** `/admin/courses` · A-03
- **Content:** all courses with thumbnail, title, language, status, course admin, number of teachers, students, revenue, last edited; filters for status, language, course admin; row actions (View, Unpublish).

#### W3-06 Course detail (admin view)

- **Route and requirements:** `/admin/courses/[id]` · A-03, CA-04, X-08
- **Content:** summary, tabs for Team, Content outline (read-only), Students, Orders, Coupons, History.
- **Actions:** **Change course admin** (pick any teacher on the course or add one; the old admin stays as a teacher; explains the effect); **Unpublish course** (hides it and stops sales; students keep access); Open in studio as read-only preview.

#### W3-07 Deleted items and restore

- **Route and requirements:** `/admin/deleted` · A-03, T-07
- **Content:** list of deleted chapters, sections, lessons and questions across all courses: course, item, who deleted it, when, how many items came with it. Restore button restores exactly what was deleted in that action, with an optional reason.
- **Error states to design:** parent is still deleted (restore the parent first), a new item now uses the same position (try again after reordering), and "this is not the top item of a delete".

### Module D. Enrollments

#### W3-08 Enrollments and manual access

- **Route and requirements:** `/admin/enrollments` · A-04 (S)
- **Content:** list with student, course, how access began (purchase, free, manual grant), status (Active, Revoked), date; filters; **Grant access** dialog (search student, choose course, required reason, optional note); Revoke with reason.
- **Note:** a student can have only one enrollment per course, ever. Re-granting after a revoke reactivates the same one.

### Module E. Money

#### W3-09 Orders list

- **Route and requirements:** `/admin/orders` · A-05
- **Content:** order number, date, student, course, coupon, total, order status, payment status, source; filters for status, date range, course, coupon, source; quick tabs (All, Pending, Paid, Failed or expired, Refunded).

#### W3-10 Order detail (KEY)

- **Route and requirements:** `/admin/orders/[id]` · A-05, A-06, X-01
- **Content:** order summary; student and course links; price, discount and total; **payment attempts** list with status, amount, time and gateway reference; refund list; enrollment status; teacher shares credited; money entries from the ledger; admin-only panel with the raw gateway messages for support cases.
- **Actions:** Create refund (W3-12), Resend receipt (NEW), jump to payment review if flagged.

#### W3-11 Payment review and failed payments (KEY)

- **Route and requirements:** `/admin/payments` · A-05, X-01
- **Tabs:** Needs review (risky payments on hold: Release or Refuse, with reason), Duplicates (money paid twice: Refund), Stuck pending (check with gateway now), Failed and abandoned (list for support follow-up).
- **Content:** payment reference, order, student, amount, risk flag, gateway status, age; a detail drawer with the timeline.

#### W3-12 Refunds (KEY)

- **Route and requirements:** `/admin/refunds` · A-06 (S), Decision 4
- **List:** refund, order, student, amount, status (Requested, Completed, Failed), method, date.
- **Create refund form:** shows paid amount, already refunded and remaining; amount (partial allowed, cannot exceed remaining); reason; method (through the gateway, or manual with a bKash or bank reference that is required to complete); **revoke course access** switch (on by default for a full refund); a warning when the 7-day window has passed, with an override that needs a written reason.
- **After completion the screen shows:** order status changed, teacher shares reversed, refund email queued.

#### W3-13 Coupons

- **Route and requirements:** `/admin/coupons` · A-06 (S)
- **Content:** all coupons (platform-wide and per course) with code, scope, discount, uses and limit, expiry, status, creator; create platform coupon form (same fields as W2-15 plus scope); Pause or Resume. Used coupons are locked except for pause and a higher limit.

#### W3-14 Revenue shares

- **Route and requirements:** `/admin/revenue-shares` · A-08 (S), Decision 2
- **Content:** per course, the teacher share rates with start date and history. Add new rate closes the old one and starts the new one; shares across teachers on a course cannot exceed 100%. An explanation states the share is calculated on what the student paid after coupons and before gateway fees (Q21).

#### W3-15 Teacher balances and payouts

- **Route and requirements:** `/admin/payouts` · A-08 (S)
- **Content:** teacher table with earned, adjustments, paid and balance; teacher detail with every credit and reversal; **Record payout** (amount cannot exceed the balance, method, reference, date); Cancel payout; **Add adjustment** (plus or minus, required reason).

#### W3-16 Ledger

- **Route and requirements:** `/admin/ledger` · A-05, X-08
- **Content:** account balances (sales revenue, gateway receivable, gateway fees, teacher payable, cash and others, which always add up to zero); a reconciliation card with green when journal, payments, refunds and teacher balances agree, and red lines when they do not; filterable list of entries with type, amount and linked order. Read-only.

### Module F. Analytics

The five analytics screens carry all 12 metrics of section 3.6. Every screen has a date range, a course filter, and a source filter where it applies. Charts need empty and low-data states, because launch volume is small (at most 50 students).

| # | Metric | Screen | Suggested visual | Priority |
| --- | --- | --- | --- | --- |
| 1 | Visits and signups by source (UTM platform, campaign) | W3-18 | Bar per platform; table by campaign | M |
| 2 | Time spent on each course page | W3-19 | Bar of average engaged minutes per course | M |
| 3 | Funnel per course: view, signup, checkout, paid | W3-19 | Funnel with counts and drop-off percent | M |
| 4 | Revenue per course, day and source | W3-20 | Line over days; stacked by source or course | M |
| 5 | Cost per acquisition per platform | W3-18 | Table of spend, paid orders, cost per paid order | S |
| 6 | Payment failure and abandoned checkout rate | W3-20 | Rate tiles and trend line | M |
| 7 | Completion rate and drop-off by chapter | W3-19 | Bar per chapter | S |
| 8 | Quiz pass rate and most failed questions | W3-19 | Pass-rate tiles; ranked list of questions | S |
| 9 | Weekly active students | W3-21 | Line per week | S |
| 10 | Repeat purchase rate | W3-20 | Single tile with trend | S |
| 11 | Teacher activity: courses published, content added | W3-21 | Table per teacher | S |
| 12 | Search terms used | W3-21 | Ranked list, zero-result terms first | S |

#### W3-17 Analytics overview

- **Route and requirements:** `/admin/analytics` · A-07
- **Content:** headline tiles for the must-have metrics (signups, revenue, funnel conversion, payment failure rate) with links into W3-18 to W3-21; a comparison with the previous period; a note on data freshness (rollups update at about 00:30 Dhaka time each night, today's figures are live).

#### W3-18 Acquisition and ad spend (KEY)

- **Route and requirements:** `/admin/analytics/acquisition` · metrics 1 and 5, X-06
- **Content:** visits and signups by platform with a campaign drill-down; paid orders and revenue by source; **ad spend entry** (platform, campaign, date range, amount in BDT, note) with an editable list; cost per paid order per platform.
- **States:** traffic without UTM tags appears as "Direct or unknown"; a hint explains how to tag ad links.

#### W3-19 Course performance (KEY)

- **Route and requirements:** `/admin/analytics/courses` · metrics 2, 3, 7, 8
- **Content:** course picker; per course: engaged time on the course page, the funnel from view to paid, completion and drop-off by chapter, quiz pass rate and the most failed questions (teacher previews excluded).

#### W3-20 Sales and payment health

- **Route and requirements:** `/admin/analytics/sales` · metrics 4, 6, 10
- **Content:** revenue by day, course and source (net of refunds); payment failure rate and abandoned checkout rate with the reasons breakdown; repeat purchase rate.

#### W3-21 Engagement and demand

- **Route and requirements:** `/admin/analytics/engagement` · metrics 9, 11, 12
- **Content:** weekly active students; teacher activity table (courses published, lessons added); search terms ranked, with zero-result terms first and a hint about courses to create.

### Module G. System

#### W3-22 Platform settings

- **Route and requirements:** `/admin/settings` · Decisions 4 and 5 (NEW screen)
- **Content:** refund window (7 days), unpaid order expiry time, gateway minimum and maximum amount, maximum payment attempts per order, sign-in lockout rules. Each change asks for a reason and appears in the audit log.

#### W3-23 Audit log

- **Route and requirements:** `/admin/audit` · X-08 (S), CA-04
- **Content:** searchable list of changes on all important records with time, who, role, action, record, and source (app, background job, or **direct database edit**, flagged in red); filters by person, record type, course and date; a detail drawer with changed fields, old and new values. Passwords are shown as hidden and lesson bodies as omitted.

#### W3-24 Background jobs

- **Route and requirements:** `/admin/jobs` · X-01, X-07
- **Content:** health of the queues (email, payments, media, analytics, maintenance), recent failures, and the **failed jobs list with a Retry button**; outbox backlog; last run time of nightly checks; last daily database backup and its result (X-09).

#### W3-25 Access monitoring and email delivery

- **Route and requirements:** `/admin/monitoring` · X-03, X-07 (NEW screen)
- **Tabs:** Possible account sharing (accounts streaming from many IP addresses in a week); Sign-in problems (lockouts and failures); Email delivery (sent, failed, and addresses suppressed after bounces or complaints).

#### W3-26 Admin account

- **Route and requirements:** `/admin/account` · S-01
- **Content:** name, email, language, change password.

#### W3-27 Admin emails

- **Templates:** payment needs review, duplicate payment to refund, refund completed, teacher account created confirmation. English and Bangla.

## 6. Cross-check against the project requirements

All 44 requirement IDs (V, S, T, CA, A, X) and all 12 analytics metrics have a home in this brief. Three requirements have no visible screen by nature (X-09, X-11 and the server side of X-04), and each is noted below. The five project objectives in section 1.2 are also covered: objective 1 by Iteration 2, objective 2 by W1-04 and W1-05, objective 3 by W1-18 to W1-20, objective 4 by Iteration 3, and objective 5 by sections 2.2 and 2.3.

### 6.1 Requirement to page matrix

| ID | Requirement (short) | Pri | Pages | Status |
| --- | --- | --- | --- | --- |
| V-01 | Browse catalog with title, teacher, price, language | M | W1-01, W1-02, W1-03 | Covered |
| V-02 | Read free course overview | M | W1-04 | Covered |
| V-03 | See full outline titles | M | W1-04, W1-05 | Covered |
| V-04 | Open free-preview lessons | S | W1-05, W2-07, W2-08 | Covered |
| V-05 | Register, log in, verify email | M | W1-08 to W1-13 | Covered, see Q5 |
| S-01 | Log in, reset password, edit profile | M | W1-11, W1-12, W1-13, W1-15 | Covered, see Q14 |
| S-02 | Buy through SSLCommerz in BDT, apply coupon | M | W1-18, W1-19, W1-20 | Covered |
| S-03 | Access all content of a purchased course | M | W1-21, W1-22, W1-23 | Covered |
| S-04 | View text, PDF, video, images | M | W1-23 | Covered, see Q17 |
| S-05 | Flash quizzes, score, past attempts, never block | M | W1-24, W1-25, W1-26 | Covered, see Q17 |
| S-06 | Mark complete, progress bar, resume | M | W1-21, W1-22, W1-23 | Covered |
| S-07 | Order history and payment status | M | W1-16, W1-17, W1-20 | Covered, see Q4 |
| T-01 | Admin-created login, change temporary password | M | W2-01, W3-04, W1-11 | Covered |
| T-02 | Create course: title, overview, thumbnail | M | W2-04, W2-06 | Covered, see Q18 |
| T-03 | Structure and drag-and-drop reorder | M | W2-07 | Covered |
| T-04 | Add text, PDF, video, image, other files | M | W2-08, W2-09, W2-10 | Covered, see Q19 |
| T-05 | Quiz at end of chapter, section or sub-section | M | W2-07, W2-11 | Covered, see Q17 |
| T-06 | Drafts; publish, update, delete without approval | M | W2-07, W2-08, W2-02 | Covered |
| T-07 | Soft delete; admin restores | M | W2-07, W2-13, W3-07 | Covered, see Q13 |
| T-08 | Mark lessons as free preview | S | W2-07, W2-08 | Covered |
| T-09 | Enrollments and completion for own courses | S | W2-18, W2-02 | Covered, see Q20 |
| CA-01 | Add and remove teachers | M | W2-14 | Covered |
| CA-02 | Delete or unpublish whole course | M | W2-16 | Covered |
| CA-03 | Set price, create coupons | S | W2-15 | Covered |
| CA-04 | View course change history | S | W2-17, W3-06, W3-23 | Covered |
| A-01 | Create teacher accounts | M | W3-04, W2-22 | Covered |
| A-02 | Manage users: view, suspend, reactivate, reset, access | M | W3-02, W3-03, W1-14 | Covered |
| A-03 | Reassign course admin, unpublish any course, restore | M | W3-05, W3-06, W3-07 | Covered |
| A-04 | Grant or revoke course access manually | S | W3-08, W3-03 | Covered |
| A-05 | View orders, payment status, failed payments | M | W3-09, W3-10, W3-11 | Covered |
| A-06 | Manage coupons and record refunds | S | W3-12, W3-13 | Covered |
| A-07 | Analytics dashboard (section 3.6) | M | W3-01, W3-17 to W3-21 | Covered |
| A-08 | Record teacher revenue share per course | S | W3-14, W3-15, W2-19 | Covered, see Q6, Q21 |
| X-01 | SSLCommerz flow, store every attempt | M | W1-18 to W1-20, W3-10, W3-11, W3-24 | Covered |
| X-02 | Enroll only after server-side confirmation | M | W1-20 (confirming, pending states), W3-10 | Covered |
| X-03 | Signed, expiring paid-video URLs | M | W1-05, W1-23 (expiry states), W3-25 | Covered |
| X-04 | Role-based access, including course roles | M | Section 2.1 shells, section 4 role table, section 2.6, W1-30 (404 rule) | Covered in UI; enforced on server |
| X-05 | Responsive on phone, tablet, desktop | M | Section 2.3, all KEY pages | Covered, see Q8 |
| X-06 | Capture UTM at first visit, save at signup | M | W1-04, W1-08 (no visible UI), W3-18 | Covered |
| X-07 | Verification, reset, receipt emails | M | W1-09, W1-12, W1-17, W1-31, W2-22, W3-27 | Covered, see Q9 |
| X-08 | Audit log of course changes | S | W2-17, W3-23 | Covered |
| X-09 | HTTPS and daily backups | M | No page. Backup status can show in W3-24 | Back end only |
| X-10 | English and Bangla everywhere | M | Section 2.2, every shell, W1-31 | Covered, see Q9, Q11 |
| X-11 | Channel interface for later SMS | S | No page. W3-25 shows email only for now | Back end only |

### 6.2 Analytics metric to page

See the table in Module F: metrics 1 and 5 on W3-18; 2, 3, 7 and 8 on W3-19; 4, 6 and 10 on W3-20; 9, 11 and 12 on W3-21. All 12 are covered with the priorities from section 3.6.

### 6.3 Things in this brief that the documents do not contain

Each item below is marked NEW in the page lists. None should go to build until the client decides.

| Item | Where | Why it is here | Question |
| --- | --- | --- | --- |
| Teachers directory and teacher profile | W1-06, W1-07, W2-20 | You asked for a list of teachers. The documents show only a teacher name on course cards and have no teacher bio or photo fields. | Q2 |
| Student reviews and ratings | W1-01, W1-04 | You asked for reviews. The requirements and the database have no reviews feature. | Q3 |
| Print or save receipt | W1-17 | Only the receipt email is specified. | Q4 |
| Contact form and cookie notice | W1-28, W1-29 | Only support email is implied. The analytics cookie is set on first visit. | Q12 |
| Media library | W2-10 | The system blocks deleting a file a live lesson uses, so teachers need to see why. | none |
| Request restore | W2-13 | T-07 says the admin restores, and no way to ask is described. | Q13 |
| Teacher earnings screen | W2-19 | Shares are recorded from day one, and teachers have no view of them. | Q6 |
| Platform settings screen | W3-22 | The refund window and other values live in settings that need an editor. | none |
| Access monitoring and email delivery | W3-25 | Account-sharing flags and email bounces exist in the data and need a screen. | none |
| Completion certificate | W1-22 (optional) | Common on other platforms, not in the documents. | Q7 |

## 7. Gaps, assumptions and open questions

The cross-check found no must-have requirement without a page. It found 24 questions, of which seven (Q1, Q2, Q3, Q8, Q17, Q19, Q23) change what the wireframes contain and should be answered before wireframing starts. For each question, the default below is what this brief already assumes, so UI/UX can start on the default and adjust later.

### 7.1 Open questions

| # | Question | Default used in this brief | Pages affected | Needed before |
| --- | --- | --- | --- | --- |
| Q1 | Is "Admin" a separate, lower role below "Super Admin"? The documents define only the Platform Admin (Super Admin). | One role. If two tiers are wanted: Admin gets users, orders, refunds and analytics; Super Admin also gets platform settings, payouts, adjustments, admin accounts and the audit log. | Iteration 3 | Wireframes |
| Q2 | Do you want a public teachers directory and teacher profiles? What fields: photo, headline, bio? | Included as NEW, with photo, headline and bio. | W1-01, W1-06, W1-07, W2-20 | Wireframes |
| Q3 | Are student reviews and ratings in Phase 1? Who can write one (only enrolled students, after what progress), and does the admin moderate? The database has no reviews table today. | Shown as a read-only block on the course page, fed by a future reviews feature. | W1-01, W1-04 | Wireframes |
| Q4 | Can a student request a refund from the site, or only contact support (admin processes it)? | Support-only. The policy and the support email show on the order page. | W1-17, W1-29 | Mockups |
| Q5 | May a student with an unverified email log in (but not buy), or must they verify before any access? | Can log in, sees a banner, cannot buy. | W1-08 to W1-11, W1-18 | Mockups |
| Q6 | Should teachers see their own earnings and payouts? | Yes, as a should-have screen. | W2-19 | Mockups |
| Q7 | Is a completion certificate wanted? | No, left out. | W1-22 | Later |
| Q8 | Must the studio and the admin console work fully on a phone? | Full on tablet and desktop; stacked, simpler view on phone. | Iterations 2 and 3 | Wireframes |
| Q9 | Are the email templates part of this design job? | Yes, as a simple template kit in both languages. | W1-31, W2-22, W3-27 | Mockups |
| Q10 | Who writes the friendly error messages in English and Bangla for the database rule codes (for example coupon used up, already enrolled)? | UI/UX supplies the pattern, the client supplies the Bangla text. | All forms | Launch |
| Q11 | In Bangla pages, should numbers and prices use Bangla digits or Western digits? | Western digits with the ৳ sign. | All pages | Mockups |
| Q12 | Who supplies Terms, Privacy and Refund policy text, and is a contact form wanted? | Client supplies the text. Email only, with an optional form. | W1-28, W1-29 | Launch |
| Q13 | Can teachers ask the admin to restore deleted items from the studio? | Yes, with a Request restore button. | W2-13, W3-07 | Mockups |
| Q14 | Does the student profile include a phone number, even though phone verification is later? | No phone field. | W1-15 | Mockups |
| Q15 | Who controls the home page hero text and featured courses? There is no content management feature in the documents. | Text is fixed in the code. All published courses show, newest first. | W1-01 | Mockups |
| Q16 | Are brand assets available (logo, colors, fonts, tone of voice)? | Neutral palette, Noto Sans Bengali, until supplied. | All pages | Mockups |
| Q17 | Quiz details: pass mark, attempt limit, explanations on answers, and whether PDFs and files can be downloaded by students. | Attempt limit and optional pass mark per quiz, optional explanation per question, downloads allowed for attachments only. | W1-23 to W1-26, W2-11 | Wireframes |
| Q18 | Can a course's language change after it is created? | Locked once the course has a published lesson. | W2-04, W2-06 | Mockups |
| Q19 | Can one lesson hold several media items (two videos, then a PDF), or one main media plus attachments? The data model suggests the second. | One main media item plus attachments. | W2-08, W1-23 | Wireframes |
| Q20 | Can teachers see student emails, or only names? | Names only. | W2-18 | Mockups |
| Q21 | Is the teacher revenue share calculated on the price after coupon and before gateway fees, as modeled? | Yes. | W3-14, W2-19 | Mockups |
| Q22 | Which video host will be used (Bunny Stream or Cloudflare Stream)? It is still undecided, and it sets the player look and the upload screen. | A neutral custom player frame and a generic upload step. | W1-23, W2-09 | Mockups |
| Q23 | Can teachers and admins also buy and take courses with the same account? The data model lets a teacher buy other teachers' courses, but not their own. | Teachers can buy and learn other courses, and see them under My learning in the student view. Admins use the student view for preview only. | Section 2.6, W1-18 to W1-23 | Wireframes |
| Q24 | Should an admin's view switcher only show the interface for their own account, or let them act as a chosen user (impersonation)? | Own account only, no impersonation. | Section 2.6, W3-03 | Mockups |

### 7.2 Other assumptions made

- Free-preview lessons open without logging in, since visitors can preview before paying (objective 2).
- One login page serves students, teachers and admins, and redirects by role.
- The payment screens of SSLCommerz (card or mobile banking choice) belong to the gateway and are not designed here. Only the screens before and after are.
- Course admin tools live on the same screens as teacher tools, shown or hidden by role.
- Search is by course title and teacher name only, because search inside lesson text is not in the documents.
- The refund window is 7 days and lifetime access applies, as accepted in decisions 1 and 4.

### 7.3 Inconsistencies noticed in the documents

- The project documentation header says version 0.1 (draft), while the file is named v1.1, and section numbering skips 1.4 and 1.5.
- Section 6 of the documentation (database schema) says the schema is decided after Friday's meeting, but a full database design already exists. The database design file itself says it has not yet been run against a live MySQL.
- V-05 says registration uses email verification, while the database enforces verification only at purchase. Q5 settles which one the interface follows.
- SSLCommerz, the video host and the test tools are marked "Not yet decided" in the tech stack, while the architecture treats SSLCommerz as the design. Q22 covers the video host.
