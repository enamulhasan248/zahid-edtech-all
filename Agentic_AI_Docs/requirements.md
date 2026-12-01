# Phase 1 requirements (condensed) — full: Spec §3
Pri: M must / S should. Layer: FE / BE / Both. Pages: see `frontend-spec.md`. Cut order if late: Plan §1.

## Visitor (V)
| ID | Feature | Pri | Layer |
|---|---|---|---|
| V-01 | Catalog: title, teacher, price, language | M | Both |
| V-02 | Free course overview | M | Both |
| V-03 | Full outline titles (chapter/section/sub-section) | M | Both |
| V-04 | Open free-preview lessons | S | Both |
| V-05 | Register + login with email verification (no phone OTP) | M | Both |

## Student (S)
| ID | Feature | Pri | Layer |
|---|---|---|---|
| S-01 | Login, reset password, edit profile | M | Both |
| S-02 | Buy via SSLCommerz in BDT, apply coupon | M | Both |
| S-03 | Access all content of purchased course | M | Both |
| S-04 | View text, PDF, video, images | M | Both |
| S-05 | Flash quizzes, score, past attempts; never block progress | M | Both |
| S-06 | Mark complete, progress bar, resume | M | Both |
| S-07 | Order history + payment status | M | Both |

## Teacher (T)
| ID | Feature | Pri | Layer |
|---|---|---|---|
| T-01 | Admin-created login; change temp password at first login (72 h expiry) | M | Both |
| T-02 | Create course: title, overview, thumbnail | M | Both |
| T-03 | Tree: chapters → sections → sub-sections → content; DnD reorder | M | Both |
| T-04 | Add text, PDF, video, image, other files | M | Both |
| T-05 | Flash quiz at end of chapter / section / sub-section | M | Both |
| T-06 | Drafts; publish, update, delete without approval | M | Both |
| T-07 | Soft delete; admin restores | M | Both |
| T-08 | Mark lessons free preview | S | Both |
| T-09 | Enrollments + completion for own courses | S | Both |

## Course Admin (CA) — plus teacher rights
| ID | Feature | Pri | Layer |
|---|---|---|---|
| CA-01 | Add / remove teachers on course | M | Both |
| CA-02 | Delete or unpublish whole course | M | Both |
| CA-03 | Set price, create course coupons | S | Both |
| CA-04 | View course change history | S | Both |

## Platform Admin (A)
| ID | Feature | Pri | Layer |
|---|---|---|---|
| A-01 | Create teacher accounts | M | Both |
| A-02 | View, suspend, reactivate, reset password, control access | M | Both |
| A-03 | Reassign course admin, unpublish any course, restore deleted content | M | Both |
| A-04 | Manual grant / revoke course access | S | Both |
| A-05 | Orders, payment status, failed payments | M | Both |
| A-06 | Manage coupons, record refunds | S | Both |
| A-07 | Analytics dashboard (metrics below) | M | Both |
| A-08 | Teacher revenue share per course | S | Both |

## Analytics metrics (Spec §3.6) → admin screens
| # | Metric | Pri | Screen |
|---|---|---|---|
| 1 | Visits + signups by source (UTM) | M | W3-18 |
| 2 | Time on each course page | M | W3-19 |
| 3 | Funnel per course: view → signup → checkout → paid | M | W3-19 |
| 4 | Revenue per course / day / source | M | W3-20 |
| 5 | Cost per acquisition (ad spend entry) | S | W3-18 |
| 6 | Payment failure + abandoned checkout rate | M | W3-20 |
| 7 | Completion + drop-off by chapter | S | W3-19 |
| 8 | Quiz pass rate, most failed questions | S | W3-19 |
| 9 | Weekly active students | S | W3-21 |
| 10 | Repeat purchase rate | S | W3-20 |
| 11 | Teacher activity | S | W3-21 |
| 12 | Search terms (zero-result first) | S | W3-21 |

## Cross-cutting (X)
| ID | Feature | Pri | Layer | FE impact |
|---|---|---|---|---|
| X-01 | SSLCommerz session, redirect, IPN, validation; store every attempt | M | BE | Checkout + result variants |
| X-02 | Enroll only after server confirmation | M | BE | Result page polls, never trusts redirect |
| X-03 | Signed expiring media URLs; access check per file | M | Both | Fetch URL per view; expired state |
| X-04 | Server-side RBAC incl. course roles | M | BE | FE guards are UX only; 404 for hidden |
| X-05 | Responsive phone / tablet / desktop | M | FE | 390 / 768 / 1280 |
| X-06 | UTM at first visit, source at signup | M | Both | `anon_id` + touch script |
| X-07 | Verification, reset, receipt emails | M | BE | Email templates (packages/emails) |
| X-08 | Audit log of course changes | S | Both | History screens |
| X-09 | HTTPS, daily backups | M | BE | — (backup status on W3-24) |
| X-10 | EN + BN UI, emails, pages; utf8mb4; Bangla font | M | Both | next-intl, every string in both |
| X-11 | Message channel interface (SMS later) | S | BE | — |

## Fixed constraints (Spec §1.3, §3.8)
≤5 courses, ≤50 students · BDT only · SSLCommerz only · web only · no teacher approval · one-time purchase, lifetime access · one language per course · creator = course admin · 7-day refund window, admin processes · no SMS · gateway min 10 BDT (totals 1–9 refused).
