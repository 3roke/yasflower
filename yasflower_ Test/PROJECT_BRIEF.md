# PROJECT BRIEF
## Yasflower_ — Flower Shop & Custom Bouquet Commerce Platform

**Project name:** `Yasflower_`  
**Brand / storefront name:** `Yasflower_`  
**Project type:** Persian RTL online flower shop, gift shop, and custom bouquet ordering platform  
**Primary market:** Iran  
**Business location:** Bukan, West Azerbaijan, Iran  
**Primary language:** Persian (Farsi)  
**Currency:** Iranian Toman  
**Theme:** Light mode only  
**Primary development environment:** Google Antigravity  
**Project stage:** Frontend-first implementation; backend and real payment/shipping integrations are future work  
**Document type:** Master product and development brief  
**Version:** 1.0

---

# 1. PRODUCT VISION

## 1.1 What we are building

Yasflower_ is an online flower shop operated from Bukan by an independent florist. It must allow customers in Bukan and, subject to the shop's actual delivery coverage and operational capacity, customers in other Iranian cities to order flowers and gifts online.

The website is not simply a conventional product catalogue. It combines two distinct ways of shopping:

1. **Ready-made arrangements:** customers choose a florist-designed bouquet or floral product that is already specified and presented as a finished product.
2. **Custom flower orders:** customers compose their own order by choosing individual flower types, colours, quantities and optional decorative elements. They may also add a greeting card or a plush toy.

The experience must make these two paths immediately understandable. A customer who wants a quick gift should be able to select a ready-made arrangement and proceed without configuring it. A customer who wants something personal should be able to build a bouquet step by step without feeling that they are completing a complicated technical form.

The final product should feel like a carefully operated, trustworthy, contemporary Iranian flower boutique: warm, elegant, visual, easy to use, and commercially practical. Avoid the appearance of a generic e-commerce template or an artificial luxury brand.

## 1.2 Primary objectives

- Present the florist's products and services in a visually compelling, easy-to-browse storefront.
- Support both ready-made and customer-composed flower orders.
- Make flower type, colour, quantity, availability and price understandable before checkout.
- Let customers optionally select wrapping paper and ribbon for their custom flower arrangement.
- Support optional greeting cards with predefined designs and messages; customers do not write a custom card message.
- Allow plush toys to be purchased as an add-on or as a standalone product.
- Support delivery in Bukan and other cities only where the shop has configured coverage.
- Provide a complete customer account area with order history and understandable order progress.
- Provide a comprehensive admin dashboard through which the owner can manage every product and configurable option shown on the storefront.
- Keep the system maintainable and ready for future API, database, payment, inventory and delivery integrations.
- Make the purchase journey exceptionally clear on mobile, where many customers are likely to shop.

## 1.3 Product principles

1. **The customer should never need to understand the internal product model.** They should think in terms of “my bouquet”, “my flowers”, “my wrapping” and “my gift”.
2. **Do not ask irrelevant questions.** Packaging questions only appear when the order contains custom loose flowers that can be wrapped.
3. **Optional means optional.** A customer must be able to continue without choosing wrapping, a card, a plush toy, or filling the order note.
4. **Do not silently change a customer's choices.** If an item becomes unavailable or its price changes, explain the issue and ask for a deliberate action.
5. **Show the complete price before order submission.** Include flower quantities, selected wrapping charges, add-ons, discounts and delivery charges where known.
6. **Keep the ready-made and custom paths distinct.** Do not expose custom packaging controls on a ready-made bouquet whose wrapping is part of the finished product.
7. **Design for real florist operations.** Availability, preparation time, delivery coverage and order status must be manageable rather than invented by the frontend.
8. **The admin must be able to manage what the customer sees.** A storefront feature is not complete if its corresponding admin data and controls do not exist.

## 1.4 What success looks like

A first-time customer can land on the homepage, understand what Yasflower_ offers, find an appropriate product, configure a custom arrangement if desired, choose a delivery address and date where supported, review the order, and submit it without confusion.

The owner can add a new flower, define its colours and per-stem price, update availability, create a ready-made bouquet, add a greeting card or plush toy, configure wrapping options, review incoming orders, update order progress, and moderate customer reviews without editing source code.

---

# 2. BUSINESS MODEL AND CATALOGUE

## 2.1 The five customer-facing product/service groups

The business has five principal catalogue groups. They are **not automatically five separate top-level pages**. Their placement in navigation, homepage sections, collection pages, product pages and the custom-order flow should be decided according to customer intent and the simplest information architecture.

### A. Ready-made bouquets and floral arrangements

Finished arrangements designed and priced by the florist.

Examples:
- Ready-made rose bouquet.
- Mixed seasonal bouquet.
- Birthday bouquet.
- Romantic arrangement.
- Celebration or congratulations arrangement.
- Other florist-designed floral products.

Rules:
- Each ready-made arrangement is a complete product with its own photos, title, description, price, availability and product details.
- Its wrapping, paper, ribbon and arrangement are part of the defined finished product.
- Customers cannot change its paper or ribbon through the custom packaging selector.
- Customers may add eligible extras such as a greeting card or plush toy, if the product and business rules allow it.
- Do not display a packaging upsell for the ready-made arrangement itself.
- If the same order also contains separately selected loose flowers, packaging may be offered for those loose flowers only.

### B. Individual flowers and custom bouquet builder

This is the central differentiating experience of Yasflower_.

Customers choose individual flower types and add a desired number of stems to a custom arrangement. They may combine multiple flower types in one composition.

Examples:
- 10 red roses.
- 10 red roses + 5 jasmine stems.
- 6 white roses + seasonal greenery.
- Any other combination that the florist has made available.

Each individual flower must have:
- Customer-facing name.
- Product image(s).
- Short and detailed description where useful.
- Available colour options.
- Price per stem, clearly labelled.
- Current availability / stock state.
- Minimum and maximum selectable quantity, if applicable.
- Optional seasonal or preparation notes.
- Optional care instructions.
- Active/inactive status.
- Sort order and homepage/category visibility controls.

Colour is a selectable variant of the flower, not a decorative label. Availability and price may differ by colour if the owner configures them that way. Do not assume every flower comes in every colour.

The custom builder should:
- Allow customers to browse available flowers.
- Clearly show each flower's price per stem.
- Allow colour selection before or while setting quantity, according to the most understandable interaction.
- Allow quantity changes with a clear stepper or equivalent control.
- Show a live composition summary.
- Show line subtotals and a running flower subtotal.
- Allow removing a flower or changing its colour and quantity.
- Support more than one flower type in a single custom composition.
- Prevent quantities below the configured minimum or above available stock / configured maximum.
- Explain unavailable colours and out-of-stock flowers.
- Preserve the customer's current selections when moving between builder steps, unless the customer explicitly resets them.
- Make it clear that this is a custom arrangement and may require florist preparation time.

Do not force a customer to select a fixed pre-defined bouquet size unless the business later explicitly introduces such a rule.

### C. Wrapping paper and ribbons

Wrapping is an optional customization for **custom loose-flower arrangements**, not a separate mandatory product that customers must browse before ordering.

The customer may choose:
- No decorative wrapping / simple florist handling (for example, a basic protective sleeve or simple transparent wrap, if this is the shop's actual standard).
- A wrapping paper option.
- A ribbon option.
- A compatible paper-and-ribbon combination, if both are offered.

The exact available options, names, colours, images, compatibility and prices must be configurable by the admin.

Important business rules:
- Wrapping is optional.
- The customer must be able to choose no additional paper/ribbon.
- The UI must state that selecting paid wrapping adds its configured cost.
- Wrapping choices apply to the custom flower composition to which they are attached.
- A ready-made bouquet keeps its own predefined wrapping.
- If an order includes a ready-made bouquet plus a custom composition, ask about wrapping only for the custom composition.
- If the order contains only a plush toy, card, or other non-flower gift, do not show wrapping questions.
- Do not ask a customer to configure wrapping for an item that cannot be wrapped as a bouquet.
- If the business supports paper without ribbon, ribbon without paper, or only specific combinations, represent those rules explicitly rather than assuming all combinations are valid.

**Recommended customer experience:** after the customer finishes composing the loose flowers, show a concise optional step or section titled along the lines of «بسته‌بندی دسته‌گل شما». Explain that it is optional. Offer a simple choice first (e.g. «بدون کاغذ و روبان» / «انتخاب بسته‌بندی»). Only reveal the relevant paper and ribbon options after the customer chooses to customize. Show thumbnails or swatches, names and any additional price. Keep the selection visually attached to the custom composition so the customer understands which flowers it applies to.

Do not place all ribbons and wrapping papers as ordinary standalone products in the main catalogue unless the business later has a separate reason to sell them independently.

### D. Greeting cards

Greeting cards are pre-designed, pre-written cards associated with occasions or messages.

Examples:
- Birthday.
- Father's Day.
- Mother's Day.
- Valentine's Day.
- Anniversary.
- Congratulations.
- Thank you.
- Other occasions defined by the owner.

Rules:
- Each card is an individual product/detail item with its own image, name, occasion, description, price (including zero-priced cards if the business chooses), availability and status.
- The message/design is predefined by the shop.
- Do not ask customers to type a message, recipient name, sender name or other personalization unless this requirement is explicitly changed later.
- The product page should show the card design clearly and explain its predefined occasion/message.
- A customer may add an eligible card to an order containing a ready-made bouquet, custom bouquet, plush toy or other supported products.
- A card may be ordered alone if the business allows it.
- If a card is added to a bouquet order, show in the cart and order summary that it is included with that order.
- Do not show a custom text field for card content.
- Card recommendations can appear on bouquet and plush product pages, in the cart, and at relevant points in checkout, but must be restrained and easy to dismiss.

### E. Plush toys

Plush toys are optional gifts that can accompany flowers or be purchased independently.

Rules:
- Each plush toy is a normal catalogue product with images, name, description, price, availability, optional size/material details and stock.
- Customers may add a plush toy to a ready-made bouquet order.
- Customers may add a plush toy to a custom bouquet order.
- Customers may buy a plush toy alone.
- A plush-only order must not trigger flower wrapping questions.
- Plush toys do not automatically require a bouquet packaging selection.
- Related-product recommendations may suggest a plush toy on bouquet pages and vice versa.
- The cart must make clear which items are flowers, cards, plush toys and optional extras.

## 2.2 Catalogue taxonomy versus shopping journeys

Do not turn every product group into a separate page simply because it exists as a business category.

Use an information architecture based on the customer's mental model:
- “دسته‌گل‌های آماده” for finished arrangements.
- “ساخت دسته‌گل اختصاصی” or an equally clear customer-friendly label for the builder.
- Occasion-based discovery such as birthday, anniversary or congratulations where it helps customers choose.
- Cards and plush toys as discoverable gift add-ons and optionally as their own collection pages.
- Wrapping options primarily inside the custom bouquet flow.

The homepage can feature all five groups through curated sections and clear entry points. Navigation should remain compact. Avoid presenting five equally weighted navigation destinations if that makes the site harder to understand.

## 2.3 Product types and capabilities

Use explicit product types / discriminated models rather than one generic product form with many irrelevant fields.

At minimum, support:
- `ready_bouquet`
- `flower_stem`
- `greeting_card`
- `plush_toy`

Wrapping options should be a separate configurable entity or option catalogue, not a normal customer-facing product by default.

The model may later support additional florist products without requiring a redesign of the entire catalogue.

---

# 3. BRAND, CONTENT AND TRUST

## 3.1 Brand name and logo

The brand name is `Yasflower_`.

The supplied logo is expected to contain the wordmark and is pink. Use the actual provided logo asset when available. Do not invent a replacement logo or create an unrelated icon mark. The owner may refine the logo later in Antigravity; until then, preserve its aspect ratio and use it consistently.

Centralize:
- Brand name.
- Logo asset path.
- Store description.
- Support phone and contact channels.
- Social links.
- Business address / location.
- Working hours.
- Delivery coverage.
- Delivery and preparation policies.
- Return / cancellation policies.
- Footer information.

Do not invent a real phone number, address, social account, business registration, trust badge or policy. Use clearly marked placeholders in demo mode.

## 3.2 Brand voice

The brand should sound:
- Warm and thoughtful.
- Elegant but approachable.
- Personal, without being overly intimate.
- Clear and reassuring.
- Natural in contemporary Iranian Persian.

Avoid exaggerated luxury language, generic AI marketing phrases, excessive exclamation marks and unsupported promises.

The emotional idea behind the brand is that flowers can preserve a feeling and make a moment memorable. A possible creative direction is the thought that a flower's feeling can stay with someone even after the flower itself changes. This is a messaging direction, not a literal product guarantee.

Possible hero-copy directions (examples to refine during content/design work):
- «بعضی حس‌ها، ماندنی‌اند.»
- «برای لحظه‌هایی که باید به‌یاد بمانند.»
- «احساست را، شاخه‌به‌شاخه انتخاب کن.»
- «زیباییِ یک هدیه، از انتخاب تو شروع می‌شود.»

Do not use the literal claim «گل‌ها هیچ‌وقت پژمرده نمی‌شوند» as a factual promise. Flowers are perishable. If the owner wants to retain the poetic idea, express it as an emotional statement rather than a claim about flower lifespan.

## 3.3 Brand content and imagery

Flowers are highly visual. Product imagery must be a core part of the experience, not decoration added after the layout.

Use:
- Clear product photography.
- Consistent image quality and crop behavior.
- Detail images for bouquet construction, paper texture, ribbon and card design where available.
- Natural, believable flower colours.
- Appropriate alt text.
- Web-optimized image formats (prefer WebP/AVIF where supported by the established stack).

Never use misleading images that show a different flower colour, bouquet size or wrapping than the selected product. Demo images must be clearly treated as demo content and must be replaceable.

---

# 4. TARGET CUSTOMERS AND CORE USER NEEDS

The website is for Persian-speaking customers in Iran, including users who may be unfamiliar with online flower ordering.

Primary customer situations:
- Someone wants a ready-made bouquet quickly.
- Someone wants to send flowers for a birthday or special occasion.
- Someone wants to choose exact flower types, colours and stem counts.
- Someone wants a bouquet with a specific paper/ribbon combination.
- Someone wants to add a predefined card.
- Someone wants to add a plush toy.
- Someone wants to send a gift to another person in Bukan or another supported city.
- Someone wants to check whether the order is being prepared or delivered.
- A returning customer wants to repeat or review a previous order.

The interface must explain unfamiliar steps in plain Persian. Do not assume customers know florist terminology. Where needed, use short helper text, examples and contextual guidance.

---

# 5. INFORMATION ARCHITECTURE AND ROUTES

The exact route structure may be refined after repository inspection. The following is the intended page and feature inventory, not a requirement to create a separate route for every catalogue group.

## 5.1 Global storefront shell

Shared storefront elements:
- Header with logo, primary navigation, search, account entry and cart.
- Compact announcement / delivery information strip where useful.
- Mobile navigation adapted for touch.
- Main content container.
- Footer with about, contact, policies, social links and useful navigation.
- Global toast / feedback system.
- Search overlay or search results experience.
- Cart access and item count.
- Breadcrumbs on relevant inner pages.

Do not overload the header. Search, account and cart must remain easy to find. Mobile header behavior must be intentionally designed.

## 5.2 Homepage

The homepage should introduce the brand and guide visitors toward the two main shopping paths.

Potential sections (choose and order based on content quality; do not blindly render every section):
1. Hero section with a strong brand message and clear primary actions: explore ready-made bouquets and build a custom bouquet.
2. Occasion discovery (birthday, anniversary, celebration, thank-you, etc.).
3. Featured / popular ready-made bouquets.
4. Custom bouquet builder introduction with a clear call to action.
5. Featured individual flowers or seasonal flowers.
6. Cards / gift add-ons.
7. Plush toys or curated gift combinations.
8. Promotions and seasonal collections.
9. Why order from Yasflower_ / service explanation.
10. Delivery coverage and ordering guidance.
11. Customer reviews / testimonials, only when genuine or explicitly demo-labelled.
12. FAQ.
13. Footer.

The homepage must be data-driven. Admins should be able to manage hero banners, promotional banners, featured collections, product rails, section visibility, section order and linked destinations where those features are implemented.

Do not fill the homepage with arbitrary carousels. Every section must have a clear discovery purpose. Use real-looking but explicitly fictional demo products until owner content is available.

## 5.3 Collection and listing pages

Provide collection/listing experiences where they improve discovery, such as:
- Ready-made bouquets.
- Flowers for a particular occasion.
- Greeting cards.
- Plush toys.
- Seasonal or promotional collections.

A listing page should support relevant controls only:
- Sort (e.g. recommended, newest, price low-to-high, price high-to-low).
- Filters that are meaningful for that product type (occasion, flower type, colour, availability, price).
- Active filter chips and clear-all.
- Result count.
- Pagination or progressive loading, appropriate to catalogue size.
- Loading, empty and error states.

Do not expose nonsensical filters. For example, a plush-toy listing should not show flower colour filters.

## 5.4 Product detail page

A product detail page must be appropriate to the product type.

Shared information where applicable:
- Product image gallery.
- Product name.
- Price and discount, if any.
- Availability.
- Description.
- Relevant attributes.
- Delivery / preparation information.
- Reviews and rating summary.
- Add-to-cart action.
- Related products and useful add-ons.

Type-specific behavior:
- Ready-made bouquet: show its fixed arrangement, flower contents if known, dimensions/size where available, predefined wrapping and care information. Do not show paper/ribbon selectors.
- Individual flower: show per-stem price, available colours, colour-specific availability, quantity selector, and clear “add to custom bouquet” / builder behavior. Avoid making a single flower page feel like a finished bouquet.
- Greeting card: show the front/design and predefined message/occasion. No personalization text input.
- Plush toy: show product details, size where available, price and stock; allow standalone purchase or adding to the current gift order where the flow supports it.

For ready-made bouquet pages, a restrained add-on area may suggest a card or plush toy. The customer must be able to decline suggestions easily.

## 5.5 Custom bouquet builder

This is a first-class product experience and must not be hidden as a minor filter or a confusing multi-product cart workaround.

The builder may be a dedicated page or a guided multi-step experience. Choose the form that best supports mobile usability and preserves selections. It must include:

1. **Introduction:** explain that the customer is creating a custom flower arrangement.
2. **Flower selection:** browse available individual flowers, with clear images, names and per-stem prices.
3. **Colour selection:** show only colours currently offered for that flower. Use accessible swatches plus text labels; colour must never be communicated by colour alone.
4. **Quantity:** choose the number of stems, with visible controls and validation.
5. **Composition summary:** list every selected flower, colour, quantity, per-stem price and line subtotal.
6. **Optional wrapping:** offer the wrapping flow only when at least one custom flower stem exists.
7. **Optional gift additions:** allow card and/or plush selection without forcing either.
8. **Review:** show the final custom arrangement and itemized price before adding it to cart.

The builder must support a customer selecting multiple flower types and different colours where the catalogue allows it. The customer should be able to edit or remove a selection without restarting the entire builder.

If the builder supports multiple separately packaged custom arrangements in one order, each arrangement must be represented as its own composition group with its own wrapping selection. Do not apply one ambiguous global wrapping choice to unrelated flowers.

### Builder UX requirements

- Keep progress and the current step understandable.
- Use concise Persian labels and helpful microcopy.
- Make the current subtotal visible without overwhelming the screen.
- On mobile, use a clear sticky or easily reachable summary/action area, while ensuring it does not cover form controls.
- Avoid a dense spreadsheet-like interface.
- Do not require login merely to explore or compose a bouquet; authentication can be required at the appropriate order/review stage.
- Preserve the composition if the customer navigates to a card or plush product and returns, as far as the current frontend architecture allows.
- Provide a clear reset action with confirmation if resetting would discard a meaningful composition.
- If stock or price changes before checkout, explain which selection changed and provide a recovery action.

## 5.6 Cart

The cart must clearly distinguish:
- Ready-made bouquets.
- Custom bouquet composition groups.
- Individual card items.
- Plush toys.
- Other supported gift items.

For a custom bouquet, show a nested summary:
- Flower name.
- Selected colour.
- Stem quantity.
- Per-stem price and line subtotal.
- Selected wrapping paper and ribbon, if any.
- Wrapping fee, if any.
- Optional linked add-ons where appropriate.

Do not flatten a custom bouquet into unrelated cart lines if doing so would lose the relationship between flowers and their wrapping. The customer must understand which wrapping belongs to which custom composition.

Cart actions:
- Change quantities where valid.
- Edit a custom composition.
- Change or remove wrapping.
- Remove an item or composition.
- Add a suggested card or plush toy.
- See updated subtotal and total.
- See price/availability changes clearly.
- Continue to checkout.

A ready-made bouquet's built-in wrapping must not appear as a separately charged wrapping option. A plush-only or card-only cart must not show a wrapping question.

## 5.7 Checkout and order submission

Keep checkout short, familiar and reassuring. Do not ask for information that is not needed to fulfil the order.

Expected information, subject to the actual business workflow:
- Customer phone number and recipient/contact information where needed.
- Delivery recipient name.
- Recipient phone number if different from the purchaser.
- Delivery province and city.
- Full address and postal code where applicable.
- Delivery date/time preference only if the business can operationally support it.
- Order summary.
- Delivery fee or an explicit “to be confirmed” state if it cannot yet be calculated.
- Optional order note / special instructions.

**Critical requirement — optional order note:** Every order submission flow must include a clearly labelled optional notes field, for example «توضیحات سفارش (اختیاری)». It must not be required. Explain briefly that the customer can use it for important details about the order or delivery. Preserve the note with the order and make it visible to authorized admins in the order detail screen. Apply a sensible character limit and show a counter if useful. Do not use this field as a substitute for structured required delivery fields.

The order note is not the greeting-card message. Cards have predefined messages and no custom text entry.

Before submission, show:
- Every item and composition.
- Flower colours and quantities.
- Wrapping choices and their additional charges.
- Card and plush add-ons.
- Discounts.
- Delivery fee / delivery-fee status.
- Final payable total or clearly identified pending amount.
- Delivery address and recipient.
- Requested delivery preference, if supported.
- Optional order note.

Do not claim an order is paid or confirmed by a real payment gateway in a frontend demo. Clearly label simulated payment and order states.

## 5.8 Authentication

Use an Iranian-friendly phone-number login flow, preferably OTP-based when backend integration is introduced.

Frontend demo requirements:
- Phone number validation for Iranian mobile format (`09xxxxxxxxx`).
- Persian and Arabic digit normalization.
- Demo OTP must be visibly labelled as a demo; never imply that an SMS was actually sent.
- Clear error, loading and success states.
- Do not store passwords, OTP secrets or sensitive credentials in local storage.
- Allow browsing and building a bouquet before login.
- Require an authenticated account for submitting a product review.
- If checkout requires authentication, preserve the cart and return the user to the correct checkout step after login.

## 5.9 Customer account dashboard

The customer account area is a required part of the product, not an optional future decoration.

Include:
- Overview / dashboard home.
- My orders.
- Order detail and order tracking timeline.
- Saved addresses.
- Profile information.
- My reviews.
- Wishlist / favourite products.
- Notifications, if implemented.
- Account settings.
- Logout.

### Order history and tracking

This is one of the most important customer features.

Customers must be able to:
- See all their orders.
- Identify each order by order number and date.
- See the current order status.
- See the ordered products and custom bouquet composition.
- See selected colours, quantities, wrapping, cards and plush toys.
- See delivery address and delivery preference.
- See payment status where applicable.
- Open a detailed order view.
- Understand the next step and, where possible, what action is expected from them.

Use a clear status timeline with customer-friendly Persian labels. Suggested statuses (the exact workflow must be configurable and operationally realistic):
1. ثبت سفارش
2. در انتظار بررسی / تأیید
3. تأیید و آماده‌سازی
4. در حال آماده‌سازی دسته‌گل
5. آماده ارسال
6. ارسال‌شده
7. تحویل‌شده
8. لغوشده (terminal state)
9. نیازمند پیگیری / با مشکل مواجه‌شده (exception state)

Do not show every internal admin status to customers. Map internal operational states to a concise customer-facing timeline. Do not mark an order delivered automatically or imply live courier tracking unless such integration exists.

### Saved addresses

Support multiple addresses with:
- Recipient name.
- Recipient phone.
- Province.
- City.
- Full address.
- Postal code where relevant.
- Optional plaque / unit details if useful for Iranian addresses.
- Address label such as home or work.
- Default address flag.

The city/province options and delivery eligibility must come from configurable data, not a hardcoded assumption that every city is serviceable.

## 5.10 Informational and system pages

Include appropriate pages/states:
- About Yasflower_.
- Contact and support.
- Delivery information and coverage.
- Ordering guide.
- Frequently asked questions.
- Privacy policy.
- Terms and conditions.
- Cancellation / refund policy, based on owner-approved rules.
- 404 not found.
- General error.
- Access denied.
- Offline / connection error where appropriate.
- Empty search results.
- Order confirmation / result page.

Do not invent legal policies or guarantees. Use placeholders clearly marked for owner review until approved.

---

# 6. THE MOST IMPORTANT ORDER RULES

This section is intentionally explicit. These rules must be treated as business logic, not optional design suggestions.

## 6.1 Packaging eligibility matrix

| Cart contents | Ask about paper/ribbon? | Explanation |
|---|---|---|
| Ready-made bouquet only | No | The arrangement already has its predefined wrapping. |
| Ready-made bouquet + card | No | The card does not need bouquet wrapping. |
| Ready-made bouquet + plush toy | No | The ready-made bouquet keeps its own wrapping; plush is an add-on. |
| Custom loose flowers only | Yes, optionally | Customer may choose wrapping or continue without it. |
| Custom loose flowers + card | Yes, optionally | Wrapping applies only to the custom flower composition. |
| Custom loose flowers + plush | Yes, optionally | Wrapping applies to the custom flowers, not the plush. |
| Ready-made bouquet + custom loose flowers | Yes, optionally, for custom flowers only | Never offer to change the ready-made bouquet's wrapping. |
| Ready-made bouquet + custom flowers + card/plush | Yes, optionally, for custom flowers only | Add-ons do not change packaging eligibility. |
| Plush toy only | No | There is no flower arrangement to wrap. |
| Card only | No | There is no flower arrangement to wrap. |
| Card + plush only | No | There is no custom flower composition. |

The condition must be based on the actual cart composition, not on the number of cart rows or a generic “gift order” flag.

## 6.2 Recommended data relationship for packaging

Treat wrapping as a configuration attached to a specific custom bouquet composition / custom flower group.

Do not attach wrapping to:
- The entire order indiscriminately.
- A ready-made bouquet.
- A greeting card.
- A plush toy.

A custom bouquet group may contain multiple flower selections. The packaging selection belongs to that group.

Suggested conceptual structure:

- `Order`
  - `OrderItem`: ready-made bouquet
  - `CustomBouquetGroup`
    - flower selection: rose, red, 10 stems
    - flower selection: jasmine, white, 5 stems
    - wrapping selection: paper option (optional)
    - ribbon selection: ribbon option (optional)
    - wrapping price snapshot
  - `OrderItem`: greeting card
  - `OrderItem`: plush toy

This is a conceptual model, not a mandate to use these exact class names.

## 6.3 Packaging selection UX

A suitable flow:

1. Customer finishes selecting loose flowers.
2. The builder summarizes the custom composition.
3. An optional packaging section appears because a custom flower group exists.
4. The customer sees two clear paths: continue without decorative wrapping, or choose wrapping.
5. If they choose wrapping, show only currently available options.
6. Display each option's name, colour, image/swatches and extra price.
7. Show the selected wrapping in the composition summary.
8. Let the customer edit it before checkout.
9. If the customer chooses no wrapping, show a simple clear label such as «بدون کاغذ و روبان» rather than leaving the field ambiguous.

If paper and ribbon can be selected independently, explain that. If they must be selected as a bundle, present a single combined choice. The actual business rule must be configurable and confirmed with the owner before final implementation.

## 6.4 Cards and predefined content

- Cards have fixed artwork and predefined wording.
- Never ask the customer to type card content.
- Do not create a “write your message” field.
- Do not attach customer name/recipient-name personalization unless explicitly requested later.
- Show card identity in cart and order details.
- Admin must be able to create, edit, activate/deactivate and reorder cards.

## 6.5 Plush toy as a standalone item

A plush toy can be the only product in the cart. This is valid.

Do not block checkout because the cart has no flowers. Do not show packaging questions or flower-builder requirements for a plush-only order.

## 6.6 Optional order note

Every order must support one optional free-text order note. It must be:
- Visible during checkout / order submission.
- Labelled as optional.
- Not required by validation.
- Stored on the order.
- Visible to authorized admins.
- Sanitized and length-limited by the eventual backend.
- Clearly separate from the predefined greeting-card content.

---

# 7. PRODUCT REVIEWS AND CUSTOMER TRUST

## 7.1 Review submission

Customers must be authenticated to submit a review.

Review form may include:
- Rating.
- Review title (optional).
- Review text.
- Product reference.
- Submission timestamp.

Do not require a customer to have purchased the product unless the owner explicitly chooses a verified-purchase-only policy. However, the system must identify whether the customer has purchased that product.

If the customer has purchased the product, display a clear badge such as «خریدار محصول». This status must be derived from order data, not a user-editable checkbox.

## 7.2 Moderation workflow

New reviews must not automatically become public.

Expected states:
- Pending review.
- Approved / published.
- Rejected.
- Hidden / archived where needed.

Admin must be able to read a submitted review, see the related product and customer, see verified-purchase status, approve or reject it, and optionally record an internal moderation note.

Only approved reviews appear publicly. Rejected or pending reviews must not leak into public product pages or aggregate ratings.

The frontend demo must represent this moderation flow clearly. Real authorization and moderation persistence require backend enforcement later.

## 7.3 Trust and social proof

Do not fabricate customer testimonials, order counts, years of experience, delivery guarantees or ratings as real facts. Demo content must be labelled or kept clearly separate from production data.

Use clear information about:
- How ordering works.
- Which cities are serviceable.
- How customers can contact the shop.
- How order progress is communicated.
- What happens if a selected flower becomes unavailable.

---

# 8. ADMIN DASHBOARD — CORE BUSINESS REQUIREMENT

The admin dashboard is a major part of Yasflower_, not an afterthought. The owner must be able to operate the shop without editing code.

The reference TajKala project has a particularly useful admin approach: clear navigation, guided forms, contextual information/help icons, consistent field explanations and manageable list/detail screens. Use that operational clarity as inspiration, but do not copy TajKala's electronics-specific information architecture or visual language.

## 8.1 Admin goals

The owner should be able to:
- Understand current business activity at a glance.
- Add and edit all product types.
- Manage flower colours, per-stem prices and availability.
- Manage ready-made bouquets and their fixed contents/wrapping.
- Manage wrapping papers and ribbons.
- Manage greeting cards and their predefined occasion/message.
- Manage plush toys.
- Manage stock and availability.
- Manage homepage banners and featured sections.
- Manage orders and update their status.
- See order notes and custom bouquet details.
- Review and moderate customer reviews.
- Manage customers and addresses within appropriate permissions.
- Configure delivery cities, fees and operational availability.
- Manage promotions and discount rules.
- Configure site content and business settings.
- Understand where each admin field appears on the storefront.

## 8.2 Admin navigation

Use a clear, grouped sidebar or responsive equivalent. Suggested groups:

**نمای کلی**
- Dashboard overview.

**فروش و سفارش‌ها**
- Orders.
- Customers.
- Reviews.

**محصولات و موجودی**
- Ready-made bouquets.
- Individual flowers.
- Greeting cards.
- Plush toys.
- Wrapping paper and ribbons.
- Product collections / occasions.
- Inventory / availability.

**محتوا و بازاریابی**
- Homepage sections.
- Banners.
- Featured products / collections.
- Promotions and discount codes.
- FAQ and informational content.

**ارسال و تنظیمات**
- Delivery coverage and cities.
- Delivery fees / delivery options.
- Store profile and contact settings.
- Order workflow / status labels.
- Admin users and roles, if required.

The exact grouping may be refined to keep the sidebar compact. Do not create redundant modules for data that is better managed contextually.

## 8.3 Product management — every storefront field must be manageable

This is a strict acceptance criterion.

For every field or option that appears on a product card, product page, builder, cart, checkout, or related-product module, identify where the owner can create and edit it in admin.

The admin forms must be type-aware. Do not show every possible field for every product type.

### Ready-made bouquet form

Support:
- Product name.
- Slug.
- Product type.
- Short description.
- Full description.
- Main image and gallery.
- Price.
- Discount / promotional price, if supported.
- Availability / stock.
- Flower contents, if known.
- Bouquet size / dimensions, if supplied.
- Fixed wrapping details.
- Occasion / collection assignment.
- Preparation time or notice, if applicable.
- Care instructions.
- Related products / add-ons.
- Featured / bestseller / new flags.
- SEO title and description.
- Active / draft / archived state.
- Sort order.

The form must not offer a customer-selectable paper/ribbon configuration for the ready-made product. The admin may describe its fixed wrapping.

### Individual flower form

Support:
- Flower name.
- Slug.
- Description.
- Images.
- Per-stem base price.
- Colour variants.
- Colour label and swatch / hex value.
- Per-colour availability and optional price override.
- Stock quantity or availability mode.
- Minimum/maximum order quantity if relevant.
- Seasonal availability.
- Preparation note.
- Care instructions.
- Category / collection.
- Featured status.
- SEO fields.
- Active / unavailable state.

A customer must not be offered a colour that is inactive or unavailable. Admin changes must propagate consistently to builder, cart validation and product detail.

### Greeting card form

Support:
- Card name.
- Image(s) / design preview.
- Occasion.
- Predefined message / description for display.
- Price (including free, if applicable).
- Stock / availability.
- Related occasions.
- Featured status.
- Active / draft / archived state.
- Sort order.
- SEO fields where appropriate.

No customer-entered card message field is required.

### Plush toy form

Support:
- Name.
- Images.
- Description.
- Price.
- Stock / availability.
- Size / material / other attributes where supplied.
- Occasion / collection.
- Related products.
- Featured status.
- Active / draft / archived state.
- SEO fields.

### Wrapping paper and ribbon management

Support separate configurable records for paper and ribbon, or combined wrapping bundles if that is how the business actually sells them.

Fields may include:
- Name.
- Type (paper / ribbon / bundle).
- Colour name and swatch.
- Preview image.
- Description.
- Additional price.
- Availability / stock.
- Compatibility rules.
- Active state.
- Sort order.

The owner must be able to choose whether:
- Paper and ribbon are independently selectable.
- A paper requires a ribbon.
- Some ribbons are compatible only with certain papers.
- A combined package is offered at one price.
- A basic no-extra-cost wrapping option exists.

Do not hardcode the current catalogue of colours or options in UI components.

### Shared product form behavior

- Clear required/optional labels.
- Inline validation and helpful examples.
- Image upload placeholders and preview.
- Save draft / publish where appropriate.
- Unsaved-changes warning.
- Confirmation before destructive actions.
- Clear empty/loading/error states.
- Helpful contextual `Info` controls for non-obvious fields.
- No dead fields or controls.
- The storefront preview / placement hint must describe where the field actually appears.
- Reuse shared field definitions and validation rules where possible.

## 8.4 Admin guidance system

Use contextual help inspired by the TajKala admin experience.

Meaningful fields, groups, stats and non-obvious table columns should have a small information/help control. On hover or keyboard focus (desktop), show a concise popover; on touch devices, use a suitable sheet/dialog.

A useful field-help panel should explain:
1. What the field means.
2. What the owner should enter.
3. Where it appears on the customer-facing site.
4. A realistic example.
5. Any validation or business rule.
6. An optional practical tip.

Never claim that a field appears in a storefront location where it is not implemented. Keep help content synchronized with actual UI behavior.

## 8.5 Order management

Order list:
- Order number.
- Date.
- Customer.
- Recipient / delivery city where appropriate.
- Item summary.
- Total.
- Payment state.
- Current status.
- Search, filters and date range.
- Pagination.

Order detail:
- Customer and recipient information.
- Delivery address.
- Requested delivery date/time if supported.
- Every order item.
- Custom bouquet composition with each flower, colour and quantity.
- Packaging attached to the relevant custom composition.
- Card and plush add-ons.
- Itemized prices and total.
- Optional customer order note, clearly visible.
- Internal admin note, separate from customer note.
- Status timeline / history.
- Payment state and reference where available.
- Admin actions to advance, cancel or flag the order according to allowed transitions.

The order note must never be lost when the admin updates status. Admin-only notes must never be shown to customers.

### Order statuses and transitions

Define a centralized status model and permitted transitions. Avoid arbitrary status changes that make the timeline contradictory.

Suggested operational states:
- New / received.
- Awaiting review or confirmation.
- Confirmed.
- Preparing.
- Bouquet assembly in progress.
- Ready for dispatch.
- Dispatched.
- Delivered.
- Cancelled.
- Attention required / exception.

Map these to customer-friendly Persian labels. The admin may see more operational detail than the customer. Record status changes with timestamp and actor when backend support exists.

## 8.6 Inventory and availability

Flowers are perishable and may have seasonal availability. The system must not assume inventory behaves exactly like durable electronics.

Support a configurable availability model, for example:
- In stock with a quantity.
- Limited stock.
- Available to order with preparation lead time.
- Temporarily unavailable.
- Seasonal / available only in a configured period.

The exact inventory policy must be confirmed with the owner. Do not automatically promise exact stem availability if the business uses manual daily stock confirmation.

Prevent overselling in the eventual backend. In frontend demo mode, clearly simulate stock and explain that server-side validation is required for production.

For ready-made bouquets, stock may be tracked as finished arrangements or as availability status depending on the business workflow. Do not infer the exact stock accounting model without owner confirmation.

## 8.7 Delivery management

The admin should be able to manage:
- Supported provinces and cities.
- Whether delivery is available in each city.
- Delivery fee or fee calculation mode.
- Free-delivery threshold, if the business uses one.
- Available delivery days.
- Available time windows, if operationally supported.
- Minimum preparation notice.
- Temporary delivery pauses / blackout dates.
- City-specific notes.

Do not hardcode that every Iranian city can be served. The storefront must only offer destinations configured as serviceable. Bukan should be available as the business's local base, but its exact delivery rules and all other cities must be owner-configurable.

## 8.8 Homepage and content management

Admin should manage:
- Hero title and supporting text.
- Hero image.
- Primary and secondary CTA labels/links.
- Promotional banners.
- Featured products.
- Featured occasions / collections.
- Custom-builder promotional module.
- Section visibility and order where supported.
- FAQ entries.
- About / contact content.
- Footer links and business information.

All content must be data-driven. Do not hardcode a banner or featured product in the homepage component.

## 8.9 Reviews and customers

Admin should be able to:
- View reviews by status.
- Filter by product, date, rating and moderation status.
- Approve / reject / hide a review.
- See verified-purchase state derived from orders.
- View customer details needed for order support.
- See order history and addresses subject to permission.
- Avoid exposing unnecessary personal information in list screens.

## 8.10 Admin overview and analytics

Useful overview cards may include:
- New orders.
- Orders requiring action.
- Orders in preparation.
- Completed orders.
- Sales totals for a selected period.
- Low-stock / unavailable flowers.
- Pending reviews.

Charts and analytics must distinguish demo data from live data. Do not fabricate business performance metrics as real.

## 8.11 Permissions and security

If multiple staff accounts are supported, define roles such as owner and staff with appropriate permissions. The owner must retain full control.

Frontend role checks are only UX; real authorization must be enforced by the backend. Do not expose sensitive customer data or destructive operations to unauthorized roles.

---

# 9. DATA MODEL AND DOMAIN RULES

The architecture must reflect the actual business relationships. Avoid a generic product schema that cannot represent a custom bouquet.

## 9.1 Suggested core entities

The following are conceptual entities; adapt names and exact schema to the existing repository:

- `Product`
- `ReadyBouquet`
- `Flower`
- `FlowerColourVariant`
- `GreetingCard`
- `PlushToy`
- `WrappingOption`
- `CustomBouquet`
- `CustomBouquetFlower`
- `Cart`
- `CartItem`
- `Order`
- `OrderItem`
- `OrderStatusHistory`
- `Customer`
- `Address`
- `Review`
- `Promotion`
- `Collection` / `Occasion`
- `DeliveryZone`
- `DeliveryRule`
- `HomepageSection`
- `Banner`
- `AdminUser` / `Role` if needed

Use a discriminated union or equivalent type-safe pattern for product types. Do not fill one universal product with dozens of irrelevant nullable fields.

## 9.2 Custom bouquet composition

A custom bouquet should be represented as a composition group, containing one or more flower selections.

Each flower selection should preserve:
- Flower product ID.
- Flower name snapshot for order history.
- Selected colour/variant ID.
- Colour name snapshot.
- Quantity in stems.
- Unit price snapshot.
- Line subtotal snapshot.

The group should preserve:
- Composition ID.
- Selected flower lines.
- Optional wrapping selection.
- Wrapping price snapshot.
- Group subtotal.
- Customer-visible summary.

Order records must preserve historical snapshots. If a flower is renamed, repriced or removed later, an old order must still display what the customer purchased at the time.

## 9.3 Price calculation

Centralize all pricing logic.

At minimum:
- Flower line subtotal = selected per-stem price × quantity.
- Custom composition subtotal = sum of its flower lines + selected wrapping charges.
- Ready-made bouquet price = its configured product price.
- Card / plush subtotal = their configured item prices × quantity where quantity is allowed.
- Order subtotal = sum of all order lines / composition groups.
- Discount = calculated from explicit valid promotion rules.
- Delivery fee = calculated from configured delivery rules or marked pending if not yet known.
- Final total = subtotal − valid discounts + delivery fee + other explicitly disclosed fees.

Never trust a client-calculated total as authoritative in production. The backend must recalculate from current product, stock, promotion and delivery data.

All money values should use integer minor units or another unambiguous representation. Define whether stored values are Toman or Rial once and use that convention consistently. Customer-facing values should be labelled in تومان. Do not mix units.

Store price snapshots on order lines so historical orders remain accurate.

## 9.4 Cart data integrity

A cart must preserve the relationship between:
- Ready-made products.
- Custom bouquet groups.
- Flower selections inside each group.
- Wrapping selections attached to each custom group.
- Cards and plush toys.

Do not infer packaging eligibility from the presence of any product category alone. Evaluate the cart's actual custom composition groups.

If the customer edits a custom composition, update its related wrapping eligibility and summary coherently. If all custom flowers are removed, remove or reset the now-inapplicable wrapping selection with a clear explanation.

## 9.5 Availability and price changes

When a selected flower colour, quantity, wrapping option or product becomes unavailable:
- Identify the affected item.
- Explain the issue in Persian.
- Preserve unaffected choices.
- Offer an edit/remove action.
- Recalculate the visible total.
- Do not silently substitute another flower or colour.

If price changes:
- Show the previous and current amount where useful.
- Ask the customer to accept the updated price before checkout.
- Do not present stale totals as final.

## 9.6 Demo data and future API

Use a clear data-access boundary:
- UI components.
- Feature hooks / application services.
- Repository interfaces.
- Mock implementation for current frontend.
- Future API implementation.

Components must not import mock datasets directly. Keep demo data in a clearly isolated location and make it removable.

The exact state-management and persistence libraries should be selected after inspecting the repository. Do not introduce a new dependency without a clear reason.

---

# 10. PERSIAN LANGUAGE, RTL AND IRANIAN COMMERCE

## 10.1 Language

The storefront and admin should be Persian-first. Use natural, concise Persian. Keep terminology consistent across pages.

Use Persian «ی» and «ک», correct نیم‌فاصله, and polite plural address. Avoid machine-translated or overly formal phrases.

Suggested consistent terms:
- دسته‌گل آماده
- ساخت دسته‌گل اختصاصی
- شاخه
- رنگ گل
- کاغذ دسته‌گل
- روبان
- کارت تبریک
- عروسک
- توضیحات سفارش (اختیاری)
- افزودن به سبد خرید
- ثبت سفارش
- پیگیری سفارش
- ناموجود
- در حال آماده‌سازی
- آماده ارسال
- تحویل‌شده

Do not use several different labels for the same action across the site.

## 10.2 RTL and mixed direction

Set the document language and direction correctly (`lang="fa"`, `dir="rtl"`).

Use logical CSS properties and avoid blindly mirroring icons or media. Isolate Latin text, phone numbers, order IDs, URLs and numeric identifiers using appropriate bidi handling such as `<bdi>` or equivalent.

## 10.3 Numbers, currency and dates

- Normalize Persian and Arabic digits in all numeric inputs.
- Display prices in Toman, with a consistent formatter.
- Use Persian-friendly date display (Jalali where appropriate) while retaining backend-compatible timestamps.
- Use consistent formatting for quantities, phone numbers, order IDs and postal codes.
- Never store a formatted display string as the only source of a numeric value.

## 10.4 Familiar Iranian shopping patterns

Use familiar conventions:
- Phone-number-first login.
- Clear address entry.
- Province/city selection.
- Toman prices.
- Familiar cart and checkout patterns.
- Clear order confirmation.
- Clear support/contact access.
- Trust and policy information without fabricated badges.
- Straightforward forms and readable error messages.

Do not imitate another Iranian store's identity or copy its exact interface.

---

# 11. RESPONSIVE EXPERIENCE

Desktop and mobile are both first-class experiences. Do not shrink desktop layouts to fit mobile.

Important mobile considerations:
- Product photography should remain prominent without pushing the purchase action too far down.
- Flower colour swatches and quantity controls must be easy to tap.
- The custom builder should feel guided, not like a long administrative form.
- Composition summary and subtotal should remain accessible.
- Packaging options should be easy to compare and select.
- Cart composition groups should be visually nested and readable.
- Checkout should avoid unnecessary fields and long dense columns.
- Customer order timeline must be readable.
- Admin tables should become cards or a deliberate mobile layout, not force page-level horizontal scrolling.
- Admin detail actions should remain reachable.
- Popovers must have touch-friendly alternatives.
- Respect safe-area insets on mobile devices.
- Avoid sticky elements covering the keyboard or form submit actions.

Suggested responsive checkpoints to review:
- 320px, 360px, 375px, 390px, 430px.
- 768px.
- 1024px.
- 1280px, 1440px and wider.

No page-level horizontal overflow, clipped controls or unreachable primary actions.

---

# 12. DESIGN SYSTEM BOUNDARY

This document defines the product, business rules, page requirements, data relationships and operational behavior. It does **not** prescribe the final visual design system.

A separate `DESIGN_SYSTEM.md` should later define:
- Brand palette and semantic colour tokens.
- Typography and font usage.
- Spacing, radius, border and shadow scales.
- Grid and container rules.
- Image treatment.
- Iconography.
- Component variants.
- Motion principles.
- Storefront and admin visual patterns.

Until that document exists, Antigravity should avoid inventing a large set of arbitrary visual tokens. Inspect the provided logo and repository assets first, then ask for missing brand-critical information when needed. The site is light-mode only; do not implement a dark-mode toggle or dark theme.

The final design should be warm, elegant, floral and contemporary, but not overly ornamental. Avoid excessive pink surfaces simply because the logo is pink. Use the logo as a brand reference, not as permission to colour every component pink.

---

# 13. COMPONENT AND INTERACTION REQUIREMENTS

Build a reusable component system appropriate to the actual application.

Likely shared components include:
- Buttons and icon buttons.
- Inputs, textareas, selects, radio groups and checkboxes.
- Quantity stepper.
- Product card variants.
- Flower selection card.
- Colour swatch group with text labels.
- Price display.
- Product image gallery.
- Product collection rail.
- Breadcrumbs.
- Tabs and accordions.
- Dialog / modal / drawer / bottom sheet.
- Tooltip / contextual field help.
- Toast and inline feedback.
- Review card and review form.
- Order status timeline.
- Address card and address form.
- Cart item and custom composition summary.
- Wrapping option card.
- Empty, loading and error states.
- Admin data table / mobile record card.
- Pagination and filter controls.

Do not build a separate component for every minor variation. Also do not force unrelated product types into an overly complex universal component.

All interactive controls must have meaningful behavior and visible states:
- Default.
- Hover.
- Focus.
- Active.
- Selected.
- Disabled.
- Loading.
- Error.
- Success.

Use semantic HTML and accessible labels. Never use a clickable `div` when a button or link is appropriate.

---

# 14. PERFORMANCE, SEO AND ACCESSIBILITY

## 14.1 Performance

Prioritize fast loading:
- Optimize flower and product images.
- Use responsive image sizes.
- Lazy-load below-the-fold media.
- Reserve image dimensions to prevent layout shift.
- Avoid heavy animation libraries and unnecessary dependencies.
- Keep client-side JavaScript proportionate.
- Avoid loading admin-only charting or editing code on public storefront routes.
- Avoid unnecessary re-renders in the builder and cart.
- Keep the initial homepage payload reasonable.

Aim for strong Core Web Vitals. Targets such as LCP ≤ 2.5s, INP ≤ 200ms and CLS ≤ 0.1 are goals, not claims about measured performance.

## 14.2 SEO

Prepare indexable public pages:
- Meaningful page titles and meta descriptions.
- Clean Persian-friendly slugs where practical.
- Canonical URL support.
- Open Graph metadata.
- Descriptive image alt text.
- Semantic heading hierarchy.
- Product structured data preparation where product details and availability are reliable.
- Breadcrumb structured data where appropriate.
- Indexable collection and product content.

Do not expose private customer, cart or admin routes to search indexing.

## 14.3 Accessibility

Follow practical WCAG 2.2 AA principles:
- Sufficient contrast.
- Keyboard navigation.
- Visible focus indicators.
- Semantic controls.
- Form labels and accessible validation messages.
- Accessible dialogs and focus management.
- Screen-reader labels for colour swatches and quantity controls.
- Do not communicate flower colour using colour alone.
- Respect reduced-motion preferences.
- Ensure touch targets are comfortably sized.

---

# 15. SECURITY AND PRODUCTION INTEGRATION

The current phase may use mock data, but the architecture must not imply that frontend-only checks are secure.

Never:
- Put secret API keys in client code.
- Store passwords or sensitive authentication data in local storage.
- Trust client-calculated prices, discounts, stock or delivery fees.
- Treat frontend role checks as authorization.
- Claim a demo payment is a real payment.
- Expose customer personal data unnecessarily.
- Trust a client-provided order total.

Future backend must validate:
- Product and flower availability.
- Colour availability.
- Stem quantities.
- Wrapping eligibility and price.
- Card and plush availability.
- Promotion rules.
- Delivery coverage and fee.
- Order totals.
- Payment state.
- User identity and permissions.
- Review eligibility and moderation state.
- Valid order-status transitions.

Use server-side validation and authorization for every sensitive operation.

---

# 16. LOADING, EMPTY, ERROR AND EDGE STATES

Every data-driven page and major component must have deliberate states.

## 16.1 Empty states

Prepare meaningful empty states for:
- No ready-made bouquets.
- No available flowers.
- No flowers in a selected colour.
- No wrapping options.
- No cards for an occasion.
- No plush toys.
- No search results.
- Empty cart.
- Empty wishlist.
- No orders.
- No saved addresses.
- No reviews.
- No admin products.
- No pending reviews.
- No orders requiring action.
- No available delivery cities.
- No promotions or homepage banners.

Explain what is missing and what the user can do next. An empty admin list should provide a relevant create/add action.

## 16.2 Loading and errors

Use layout-preserving skeletons where appropriate. Provide retry actions for recoverable errors. Do not expose stack traces or technical details to customers.

## 16.3 Essential edge cases

- 0, 1 or many flower types.
- Long Persian and mixed Persian/English product names.
- Flower with one colour or many colours.
- A colour becoming unavailable after selection.
- A flower running out of stock while in cart.
- Quantity exceeding available stock.
- Price changing before checkout.
- Custom bouquet with flowers but no wrapping.
- Custom bouquet with paper only, ribbon only, or a valid bundle, according to configured rules.
- Ready-made bouquet plus custom flowers.
- Ready-made bouquet plus card and plush.
- Plush-only order.
- Card-only order.
- Card + plush order.
- Cart containing multiple custom bouquet groups with different wrapping.
- Customer removing all flowers from a custom group.
- Customer removing a card or plush add-on.
- Delivery city not supported.
- Delivery date no longer available.
- Order note left blank.
- Very long order note within the allowed limit.
- Customer refreshes or returns to a partially composed bouquet.
- Product or wrapping option is deactivated while present in a cart.
- No image, missing description, no reviews or no stock.
- 320px viewport with no page-level horizontal scroll.

---

# 17. PROJECT STRUCTURE AND CODE ORGANIZATION

Inspect the existing repository before choosing or changing the framework. Preserve a working stack where practical. If the project is new, use a modern, maintainable TypeScript-based frontend architecture appropriate to the installed environment.

Suggested conceptual separation:
- `app/` — routes, layouts and route-level composition.
- `components/ui/` — generic accessible primitives.
- `components/storefront/` — shared customer-facing components.
- `components/admin/` — admin shell and admin components.
- `features/catalog/` — product types and catalogue experience.
- `features/bouquet-builder/` — custom composition and wrapping logic.
- `features/cart/` — cart and pricing presentation.
- `features/checkout/` — delivery and order submission.
- `features/account/` — customer account and order history.
- `features/admin/` — admin workflows.
- `services/` — repository interfaces and data services.
- `data/mock/` — isolated demo fixtures.
- `lib/` — formatters, validation, pricing and shared utilities.
- `types/` — shared domain types.
- `config/` — site and business configuration.
- `public/` — logo, fonts and optimized media.
- `docs/` — component inventory, progress and API handover.

Adapt to the repository rather than creating duplicate or unnecessary folders.

Keep business logic out of presentation components. Centralize:
- Price calculations.
- Persian digit normalization.
- Toman formatting.
- Date formatting.
- Flower availability rules.
- Packaging eligibility.
- Order status mapping.
- Delivery eligibility.
- Validation schemas.

Do not scatter the same rule across the builder, cart, checkout and admin.

---

# 18. DEVELOPMENT PHASES

Implement incrementally. Each phase should be completed and reported before moving to the next unless the owner explicitly requests otherwise.

## Phase 1 — Repository inspection and foundation
- Inspect repository, framework, dependencies and scripts.
- Inspect logo, images and fonts.
- Read project documentation.
- Establish configuration, domain types, folder structure and documentation.
- Identify unresolved business questions; do not invent answers.

## Phase 2 — Domain model and shared foundations
- Product type model.
- Flower colour and quantity model.
- Custom bouquet composition model.
- Wrapping option model and eligibility rules.
- Cart and order model.
- Shared formatters, validation and pricing.
- Base UI primitives and responsive foundations.

## Phase 3 — Storefront shell
- Header and navigation.
- Search entry.
- Cart entry.
- Footer.
- Mobile navigation.
- Global dialogs, toasts and feedback.

## Phase 4 — Homepage and catalogue discovery
- Homepage sections.
- Ready-made bouquet collections.
- Flower discovery.
- Occasion collections.
- Cards and plush discovery.
- Search, sorting and relevant filters.
- Collection/listing empty states.

## Phase 5 — Product detail experiences
- Ready-made bouquet detail.
- Individual flower detail.
- Greeting card detail.
- Plush toy detail.
- Galleries, related products and reviews.

## Phase 6 — Custom bouquet builder
- Flower selection.
- Colour selection.
- Quantity controls.
- Multi-flower composition.
- Live price summary.
- Optional wrapping selection.
- Optional card/plush additions.
- Edit and persistence behavior.
- Mobile builder experience.

## Phase 7 — Cart, checkout and order confirmation
- Grouped cart representation.
- Correct packaging eligibility.
- Itemized totals.
- Address and delivery selection.
- Optional order note.
- Demo payment / submission state.
- Confirmation page.

## Phase 8 — Authentication and customer account
- Phone login / demo OTP.
- Profile.
- Addresses.
- Wishlist.
- Reviews.
- Order list, detail and status timeline.
- Settings and logout.

## Phase 9a — Admin foundation and catalogue
- Admin layout and navigation.
- Overview.
- Ready-made bouquet management.
- Flower and colour management.
- Cards.
- Plush toys.
- Wrapping paper and ribbons.
- Shared product image management.

## Phase 9b — Admin operations and content
- Order management and status transitions.
- Customer management.
- Review moderation.
- Inventory / availability.
- Delivery zones and rules.
- Homepage content.
- Promotions.
- FAQ and informational content.
- Settings and roles.

## Phase 10 — Integration review and refinement
- Review cross-feature data consistency.
- Review all cart combinations and packaging rules.
- Review desktop and mobile layouts.
- Review loading, empty, error and edge states.
- Fix broken navigation and dead controls.
- Update component and progress documentation.

## Phase 11 — Backend handover and production preparation
- Document domain models and API boundaries.
- Document pricing and stock validation requirements.
- Document authentication and authorization requirements.
- Document payment and delivery integration points.
- Ensure demo data is isolated and removable.
- Ensure no demo behavior is presented as production functionality.

---

# 19. STRICT PROJECT RULES

1. **Do not invent business facts.** Do not fabricate phone numbers, delivery cities, prices, policies, testimonials, trust badges or operational guarantees.
2. **Do not confuse ready-made and custom bouquets.** Ready-made arrangements have fixed wrapping; custom loose flowers may have optional wrapping.
3. **Do not show packaging questions when there is no custom flower composition.**
4. **Do not apply custom wrapping to a ready-made bouquet.**
5. **Do not ask customers to write greeting-card messages.** Card content is predefined.
6. **Do not require a card, plush toy or wrapping selection.**
7. **Do not require the order note.** It must always be optional.
8. **Allow plush-only and card-only orders** if the business has enabled those products for standalone sale.
9. **Keep the custom bouquet as a composition group.** Preserve the relationship between its flowers and its wrapping.
10. **Every storefront-manageable field must have an admin management path.**
11. **Do not hardcode product or option data into page components.**
12. **Do not duplicate business logic** between builder, cart, checkout and admin.
13. **Keep mock data separate** and explicitly identifiable.
14. **Do not treat local storage as a secure database.**
15. **Do not trust frontend totals or permissions** in production.
16. **Do not claim real payment, SMS or courier tracking** when only demo behavior exists.
17. **Do not sacrifice mobile usability.**
18. **Do not introduce a dark theme.** This project is light-mode only.
19. **Do not create a generic AI-looking template.** Use meaningful hierarchy and purposeful layouts.
20. **Do not leave dead buttons, fake links or inert form controls.**
21. **Preserve existing working code** and avoid unnecessary rewrites.
22. **Document important architecture and business-rule changes.**
23. **Ask when a business rule is genuinely unknown.** Do not silently make an operational decision on behalf of the owner.

---

# 20. ACCEPTANCE CRITERIA

The frontend is not complete merely because routes and screens exist.

## 20.1 Customer experience
- A customer can understand the difference between ready-made and custom bouquets.
- Ready-made products can be browsed and ordered without packaging customization.
- Customers can compose a bouquet from multiple flower types.
- Customers can select valid colours and quantities.
- Prices update correctly.
- Optional wrapping appears only for custom flower compositions.
- Ready-made bouquet wrapping cannot be changed.
- A mixed cart offers wrapping only for its custom flower group(s).
- Plush-only and card-only carts do not show wrapping questions.
- Cards show predefined content and no custom message input.
- Plush toys can be added to flowers or purchased alone where enabled.
- The optional order note is present and can remain blank.
- Cart and checkout show a correct, itemized summary.
- Delivery eligibility is clear and not fabricated.
- Customers can see their orders and understandable status progress.

## 20.2 Admin experience
- Admin can create, edit, activate and deactivate every product type.
- Admin can configure flower colours, per-stem prices and availability.
- Admin can configure wrapping options and their prices/compatibility.
- Admin can manage card designs and predefined occasion content.
- Admin can manage plush toys.
- Admin can manage homepage content and promotions.
- Admin can view complete order composition and optional customer note.
- Admin can update order status through valid transitions.
- Admin can moderate reviews.
- Admin can manage delivery coverage and relevant rules.
- Admin guidance explains meaningful fields and their storefront placement.
- No storefront capability exists without a corresponding data-management path.

## 20.3 Data integrity
- One source of truth for products and options.
- No duplicated independent product datasets.
- Historical order snapshots remain understandable after catalogue edits.
- Custom composition and wrapping relationships remain intact.
- Pricing logic is centralized.
- Unavailable options cannot be silently ordered.
- Demo data can be removed without breaking the application.

## 20.4 Quality
- Natural Persian copy and correct RTL.
- Responsive desktop and mobile experiences.
- No page-level horizontal overflow at 320px.
- Accessible form and control states.
- Optimized images and sensible loading behavior.
- Clear empty, loading and error states.
- No misleading production claims.

---

# 21. ANTIGRAVITY OPERATING GUIDANCE

Before implementation, read this `PROJECT_BRIEF.md` completely, together with `DESIGN_SYSTEM.md` and `ANTIGRAVITY_PROMPT.md` when they are present.

Use this document as the source of truth for product scope, customer journeys, domain relationships, business rules, admin capabilities and acceptance criteria.

Use `DESIGN_SYSTEM.md` as the source of truth for visual tokens, typography, components, responsive patterns and motion.

Use `ANTIGRAVITY_PROMPT.md` as the source of truth for implementation workflow, technical constraints and phase execution.

If documents conflict:
- Business behavior and product scope: this brief wins.
- Visual styling and component appearance: the design system wins.
- Agent workflow and technical execution constraints: the master prompt wins.
- If a conflict affects a business rule or could cause data loss, stop and ask the owner rather than guessing.

## 21.1 Inspect before changing
- Inspect the existing repository and relevant files.
- Identify reusable components before creating new ones.
- Trace shared data and state before modifying it.
- Avoid unrelated file changes.
- Preserve existing functionality.

## 21.2 Implement in controlled phases
- Execute only the phase the owner has approved.
- Do not jump ahead to later phases.
- Report what is complete and what remains.
- Wait for approval before continuing.

## 21.3 Business-rule review before implementation
For every change involving cart, builder, checkout, products or orders, consider at minimum:
- Ready-made bouquet only.
- Custom flowers only.
- Ready-made + custom flowers.
- Custom flowers + card.
- Custom flowers + plush.
- Ready-made + card/plush.
- Plush-only.
- Card-only.
- Multiple custom compositions if supported.
- Empty or unavailable options.

Do not implement a generic solution that breaks one of these combinations.

## 21.4 Admin parity review
Whenever a new storefront field, option, section or behavior is introduced, explicitly identify:
- Where its data is created.
- Where it is edited.
- How it is activated/deactivated.
- How it is ordered or featured, if relevant.
- How validation is handled.
- How the storefront consumes it.
- What happens when it is unavailable or deleted.

If the feature requires admin configuration and no admin path exists, it is not complete.

## 21.5 Completion report

After each approved phase, report briefly in Persian:
- انجام‌شده
- فایل‌های مهم اضافه/ویرایش‌شده
- قابلیت‌های عملیاتی
- موارد باقی‌مانده
- تصمیم یا اطلاعات موردنیاز از مالک
- محدودیت‌ها یا نکات مهم

Never claim that a feature is complete if it is only a static visual representation.

---

# 22. OPEN BUSINESS DECISIONS — DO NOT GUESS

The following items need owner confirmation before their final behavior is locked. The frontend may use clearly labelled temporary configuration values, but must not present assumptions as business facts.

1. **Delivery coverage:** Which cities outside Bukan can actually be served? Is delivery handled by the shop, a courier, partner florists or another method?
2. **Delivery pricing:** Is the fee fixed by city, distance-based, calculated manually, or confirmed after order review?
3. **Delivery scheduling:** Can customers choose a date or time window? What is the minimum preparation notice?
4. **Flower stock:** Is inventory tracked by exact stem count, daily availability, or manual confirmation?
5. **Wrapping model:** Can paper and ribbon be selected independently, or are they sold as predefined combinations? Is simple protective wrapping included at no extra charge?
6. **Wrapping price:** Is the price charged per custom composition, per selected paper/ribbon, or by another rule?
7. **Multiple bouquets:** Can one order contain multiple separately composed custom bouquets, each with its own wrapping?
8. **Card and plush standalone sales:** Are all cards and plush toys allowed to be ordered alone?
9. **Payment:** Which payment methods will be supported in production? Is payment collected online, on delivery, or after manual confirmation?
10. **Cancellation / returns:** What are the real policies for perishable flowers, custom arrangements and non-flower gifts?
11. **Order confirmation:** Does the owner manually confirm availability and delivery before accepting an order?
12. **Order notes:** What maximum length is appropriate, and should admins be able to reply or request clarification?
13. **Customer account:** Is phone OTP the final authentication method?
14. **Reviews:** Are reviews allowed only from verified purchasers, or from any authenticated customer with a verified-purchase badge where applicable?
15. **Seasonal products:** How should flowers that are temporarily unavailable be displayed and reactivated?

These questions should be resolved with the owner as the relevant phase approaches. Do not block unrelated foundation work while waiting for every answer.

---

# 23. FINAL PRODUCT VISION

Yasflower_ should become a complete, polished online flower boutique that combines the convenience of ready-made gifts with the personal nature of building a custom bouquet.

The customer experience should feel simple even though the underlying system supports meaningful complexity:
- Ready-made bouquets stay fixed and straightforward.
- Custom flower compositions remain flexible and understandable.
- Wrapping is optional and attached to the correct custom composition.
- Cards remain predefined.
- Plush toys work both as add-ons and standalone products.
- The optional order note is always available at order submission.
- Order progress is transparent.
- The owner can manage every important part of the business through the admin dashboard.

**The highest priorities are:**
1. Clear and frictionless customer journeys.
2. Correct custom bouquet and packaging business logic.
3. Excellent mobile usability.
4. Beautiful, truthful flower photography and product presentation.
5. A genuinely useful admin dashboard with full storefront parity.
6. Accurate order composition, pricing and status history.
7. Natural Persian RTL experience.
8. Performance, accessibility and maintainable architecture.
9. A clean path from mock frontend to secure backend integration.

Every product, interaction and technical decision should support this vision.

---

**END OF PROJECT BRIEF**
