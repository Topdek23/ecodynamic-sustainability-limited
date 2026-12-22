# ESL Gas Distribution Website

A lightweight, framework-free static website for Ecodynamic Sustainability Limited.

## Files
- `index.html` — landing page
- `order.html` — customer request hand-off page
- `styles.css` — responsive styling
- `script.js` — current year and hosted form link

## Customer form
The customer form currently points to:
`https://tally.so/r/2jrrEj`

To change it, update `CUSTOMER_FORM_URL` in `script.js` and the fallback link in `order.html`.

## Deploy to Vercel
1. Create a GitHub repository and upload the contents of this folder (not the ZIP itself).
2. In Vercel, select **Add New → Project** and import the repository.
3. Framework Preset: **Other**.
4. Build Command: leave empty.
5. Output Directory: leave empty or use `.`.
6. Deploy.

No Node.js build, server, database or environment variables are required. Customer submissions are handled by Tally, not by this website.
Website deployment is managed through Vercel.
## Before public launch
- Confirm the Tally form and notification settings with ESL.
- Submit a test entry using clearly marked test details, then check that the response appears in Tally and the internal notification reaches the intended mailbox.
- Do not make a real payment during testing.
- Confirm ESL's gas availability, approved pricing and service areas before publishing any claims about them.
