# Manual bKash payment and payment methods

Approved 2026-12-26.

**Why:** start selling courses now, without waiting for SSLCommerz. SSLCommerz stays in the code for later.

## Behaviour

**Payment methods (Super Admin only)**
- bKash: on/off, number, optional QR code image (added by the user 2026-12-26), account type (personal "Send Money" or merchant "Payment"), optional instructions. It can't be on without a number.
- SSLCommerz: listed as "Not connected yet"; can't be turned on until the real gateway is built.
- Every method off: checkout says payments are unavailable. Free courses still work.

**Checkout**
- The student picks bKash; this places the order and fixes the price.
- They see the exact amount, the number with a copy button, the QR code if there is one, and the steps. They enter the bKash number they paid from and the transaction ID, then see "We're checking your payment".
- The order doesn't expire while it waits for review. One submission waits at a time. A transaction ID works once.

**Payment review (the existing Payments page and its menu permissions)**
- Also shows the student, their bKash number, the transaction ID and the amount.
- Approve opens the course and sends one email: payment approved, you can start, with the receipt details.
- Reject needs a reason. The student gets it by email and can submit again.
- Too little money: reject, return the money by bKash outside the system, the student pays again in full. A rejected bKash payment records no money.
- Super Admin always; other admins with the Payments permission. Only people who can review get the "new payment" email.

## Approaches

1. **bKash as another kind of payment in the existing records and review (chosen).** Sales, teacher shares, receipts and refunds work unchanged.
2. A separate bKash request table. Duplicates the sales, share and refund records.
3. Automatic checking through the bKash API. Needs a merchant API account.

## Not included

Top-up payments, automatic bKash checking, the SSLCommerz gateway itself, screenshots of payments.

## Limits

- The server setup files send email to a test inbox. A real email service is needed before students receive anything.
- Not for production until approved separately.
