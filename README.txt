KALYN WHITNEY HAIR SALON — WEBSITE
==================================

WHAT'S INSIDE
  index.html      Home page
  services.html   Full services with photos & prices
  pricing.html    Price list cards + FAQ
  about.html      Brand story, mission & vision
  booking.html    Booking system (form -> confirmation -> send by Text/WhatsApp/Email)
  contact.html    Contact form, details, map
  css/style.css   All styling (colors at the top under ":root")
  js/script.js    All interactions (phone/email at the top of the file)
  images/         All photos (54 files)

HOW TO VIEW
  Just double-click index.html — it opens in any browser. No server needed.

HOW THE BOOKING SYSTEM WORKS
  The client fills in: name, phone, service (auto-filled from the price list),
  date, time (8AM–9PM slots), in-salon or home service, and notes.
  After validation, a confirmation popup shows a summary with 3 one-tap options:
    - Send via Text Message  -> opens SMS to (404) 259-4335, message pre-written
    - Send via WhatsApp      -> opens WhatsApp chat, message pre-written
    - Send via Email         -> opens email to salon6052@gmail.com, pre-written
  No hosting or backend required — requests arrive straight to the salon's phone/email.

QUICK EDITS
  - Phone or email: change SALON_PHONE / SALON_EMAIL at the top of js/script.js
    (also update the tel:/sms:/mailto: links in the footers).
  - Prices/services: edit the SERVICES list at the top of the booking section
    in js/script.js, and the cards in pricing.html / services.html.
  - Colors: edit the ":root" variables at the top of css/style.css.
  - Instagram: search for 'TODO' in the HTML files and replace "#" with the IG link.
  - Map: in contact.html, replace the iframe src with the exact address embed
    from Google Maps (Share -> Embed a map).

HOSTING (FREE OPTIONS)
  Upload the whole folder to Netlify (drag & drop at app.netlify.com),
  GitHub Pages, or Vercel. Set index.html as the start page (automatic).
