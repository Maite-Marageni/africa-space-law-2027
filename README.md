# 2nd Africa Space Law & Policy Conference 2027

Static, responsive, multi-page website prototype for 27–28 May 2027.

## Getting started

Extract the ZIP, then open `index.html` in any modern browser. No build, dependencies or internet connection are required. For development, open the extracted folder in VS Code and use Live Server, or run:

```sh
python -m http.server 8000
```

Then visit http://localhost:8000.

## Structure

- index.html — Home / save-the-date
- about.html — Conference overview and focus areas
- programme.html — Two-day agenda with interactive tabs
- sponsors.html — Sponsor and partner placeholders
- venue.html — Confirmed CSIR ICC venue, address, photo, interactive map and directions
- registration.html — Demonstration delegate form
- assets/css/style.css — Shared styles and responsive layouts
- assets/js/script.js — Shared navigation, programme tabs and form demo
- assets/images/hero.webp — Locally bundled Africa-from-space hero image

All pages use relative links, so they can also be hosted on a standard static web server. The navbar and footer are repeated in each HTML file; update them consistently across the six files (or refactor to shared templates when introducing a framework).

## Before production

Confirm the official conference title, branding, venue, sponsor logos, programme, speaker information and registration requirements. The sample registration form does not transmit or save data. A production registration workflow requires server-side validation, protected storage, appropriate privacy/consent information, access control and a tested submission process.

The hero image is an AI-generated illustration, not an official satellite photograph.

## Branding and venue assets

- assets/images/conference-logo.webp — approved mockup logo, optimised for web use.
- assets/images/favicon.png — compact emblem from the conference logo.
- assets/images/csir-icc.webp — exterior photo, sourced from Baysider: https://www.baysider.com/Business/Csir_International_Convention_Centre/ (confirm usage permission before official launch).
- Venue details: https://www.csiricc.co.za/visitors/map-directions/

The embedded Google map and external directions links require an internet connection. The rest of the prototype is static and works offline.
