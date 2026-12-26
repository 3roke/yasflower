# Business Rules & Remaining Clarifications — Yasflower_

## 1. Confirmed Business Rules (Locked in `src/config/business.ts`)

| ID | Rule | Confirmed Owner Decision |
|---|---|---|
| A1 | Brand logo | **Done** — medium-bold zero-noise transparent WebP at `public/brand/yasflower-logo.webp` (`988×300`, `25.3 KB`, authentic dusty-rose `#A96177`). UI keeps accessible `--rose-600` (`#C92F68`). |
| Q1 | Delivery coverage | **Confirmed** — Bukan and all other Iranian cities. Bukan supports faster same-day delivery. |
| Q2 | Delivery pricing | **Confirmed** — 4-method shipping matrix based on **destination city** (see §1.1 below). All tariffs/estimates/statuses editable in Admin. |
| Q3 | Delivery scheduling | **Confirmed** — Date + up to 4 time slots per day (never 30-min granularity). Minimum 2–3h lead time for urgent/same-day orders (`minLeadTimeHours: 3`). |
| Q4 | Flower stock model | **Confirmed** — Exact stem count managed by Admin. Never expose high stock counts to customers; reveal remaining count only when below `lowStockThreshold` (`< 5`). |
| Q5 | Wrapping model | **Confirmed** — Paper + ribbon are sold together as paired colour **sets** (`mode: "set"`), NOT independent. Simple protective wrap («بدون بسته‌بندی تزیینی») is free. |
| Q6 | Wrapping pricing | **Confirmed** — Admin sets a small additional price per colour set. |
| Q7 | Multiple custom bouquets | **Confirmed** — Allowed in a single order, each with its own flowers and wrapping set. UX must stay super clear and unconfusing. |
| Q8 | Standalone cards & plush | **Confirmed** — Plush toys allowed standalone. **Greeting cards are NOT sold alone**: must accompany a ready bouquet, custom flower composition, or plush toy (card + plush is allowed). |
| Q9 | Payment model | **Confirmed** — Online payment covers products + confirmed shipping (in-store pickup free, Bukan courier prepaid, Pishtaz Post prepaid). Tipax freight is strictly post-paid COD and **never** added to online total. (Demo checkout remains clearly labelled until gateway integration.) |
| Q10 | Cancellation & returns | **Confirmed** — Customers may request cancellation shortly after placing an order (e.g. within 10 minutes), subject to **admin approval**. Returns/issues are handled by contacting support. |
| Q11 | Manual order confirmation | **Confirmed** — Every order requires admin review/confirmation. |
| Q12 | Optional order note | **Confirmed** — Max 400 chars, optional. Admin reply is optional; if admin replies, customer receives an in-site notification (or admin may call directly). |
| Q13 | Authentication & profile | **Confirmed** — Phone OTP login only (demo OTP `123456` until SMS API). Profile details (name, address, etc.) are collected when submitting a review or confirming checkout, not during initial login. |
| Q14 | Product reviews | **Confirmed** — Any logged-in user can submit. **All** reviews require admin moderation before publishing (even verified buyers). Verified buyers get «خریدار محصول» badge. Customer dashboard shows status (pending / approved / rejected). Rejecting a review **requires** an admin reason shown to the customer (+ in-site notification). Approving requires no note. |
| Q15 | Out-of-stock / seasonal | **Confirmed** — Show product with «ناموجود» badge and disable the add button. |

### 1.1 Confirmed Shipping Matrix (Destination-City Driven)

| Destination | Method ID | Label | Fee & Payment Mode | Estimated Time |
|---|---|---|---|---|
| **Bukan only** | `in_store_pickup` | دریافت حضوری از فروشگاه | `0` تومان (رایگان) — show shop address & pickup instructions | همان روز با هماهنگی |
| **Bukan only** | `bukan_courier` | ارسال با پیک در محدوده بوکان | `80,000` تومان (پیش‌فرض، قابل ویرایش) — **prepaid online** | همان روز (حداقل ۲ تا ۳ ساعت) |
| **Outside Bukan** | `pishtaz_post` | ارسال با پست پیشتاز | `120,000` تومان پیش‌فرض (بازه اولیه `100k–150k`، قابل تعریف برای هر شهر/گروه) — **prepaid online** | حدود ۷ تا ۱۰ روز کاری (تخمینی) |
| **Outside Bukan** | `tipax_cod` | ارسال با تیپاکس | `null` (نامشخص) — **پس‌کرایه (`post_paid_cod`)**، در مبلغ آنلاین لحاظ نمی‌شود | حدود ۳ تا ۴ روز کاری (تخمینی) |

Mandatory Tipax warning (shown in both shipping selection and final order summary):
> «هزینه ارسال تیپاکس در مبلغ پرداختی شما محاسبه نشده است. هزینه حمل سفارش هنگام تحویل درب منزل، مستقیماً توسط شرکت تیپاکس از شما دریافت خواهد شد.»

| C1 | Outside-Bukan product eligibility | **Confirmed** — All product types (including fresh flowers/bouquets) are eligible for Post & Tipax outside Bukan. |
| C2 | 4 daily time slots & pickup | **Confirmed** — Default slots (`۹–۱۲`, `۱۲–۱۵`, `۱۵–۱۸`, `۱۸–۲۱`, editable in Admin) apply to both Bukan courier delivery AND Bukan in-store pickup. |
| C3 | Initial Pishtaz fee & bold logo | **Confirmed** — Default Pishtaz Post base fee is `120,000` Toman (editable per city/group in Admin). Refined bold logo approved. |

---

## 2. Minor Remaining Owner Assets

| ID | Item | Status | Needed By |
|---|---|---|---|
| A2 | Store address, phone, working hours, socials | **Almost done** | Address (`بوکان - بلوار کردستان، کوچه آریا ۳`), phone (`+989142075158`), and hours (`۱۰ صبح تا ۱۱ شب`) confirmed; social links optional later. |
| A3 | Final legal/privacy/terms/return texts | Pending | Phase 13 |
