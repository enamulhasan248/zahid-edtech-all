# Give a student access to any course

Approach and scope approved 2026-12-29: access only, no payment recorded.

**Why:** staff need to open a course for a student who has not paid on the site, for example for a scholarship, a cash payment or a
support case. Only people the Super Admin trusts may do it.

## What exists today

The admin console already has an Enrollments page with **Grant access** and **Revoke**, and a menu permission for each. A grant needs
a reason, is written to the audit log and creates no order. Three things are wrong:

- Every Admin has the permission, because it is in the Admin template.
- It does not work on its own: the student and course lists also need permission to view Users and Courses.
- The course list stops at 100 courses.

## Behaviour

**Who can do it**
- Only the Super Admin at first. "Grant access" is removed from the Admin template and from every existing Admin.
- The Super Admin gives it to single Admins on the existing Menu permissions page. As with every action, View on Enrollments comes
  with it.
- "Revoke access" and "View" on Enrollments do not change.

**Granting**
- The Grant window opens from the Enrollments page, or from an active student's page with that student already filled in.
- It searches active students by name or email, and all courses that are not deleted by title. It works with this permission alone.
- Unpublished and draft courses can be chosen, with their status shown. The student sees only the lessons that are published.
- Changing a search clears the choice made from it, so nobody grants to a person who is no longer shown.
- The window says that no payment is recorded, and to write any payment made another way in the reason.
- The student finds the course in My Learning at once.

**Rules that stay:** a reason is required; every grant is in the audit log; staff and suspended accounts are refused; a student
cannot get a course they already have.

**Money:** a grant creates no order, no revenue and no teacher share. If the student has a payment waiting for review and it is
approved later, that sale is recorded as usual.

## Approaches

1. **Finish the existing page and permission (chosen).** Smallest change; one place for access, history and revoking.
2. A new menu and page only for granting. It would duplicate what Enrollments already does.
3. A page fixed to the Super Admin. Simple, but the permission could never be given to anyone else.

## Not included

Recording cash payments as sales, an email to the student, granting to many students at once, and access that expires.

## Decided by Claude, please check

- The student search needs at least 2 characters and shows up to 10 people, with name and email only.
- The course search shows the first 20 by title; typing narrows it.
- The message "You already own this course." becomes "This course is already open on this account.", because admins see it too.
- On Enrollments, someone who cannot view Courses does not get the course filter, and someone who cannot view Users sees student
  names without a link. Both would lead them to nothing.

## Risk

Existing Admins lose the button as soon as this is deployed. Tell anyone who uses it, and give it back to those who need it.
