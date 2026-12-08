# VEN APP Official Website — Render Static Site

This is a standalone static website for VEN APP. It uses the supplied official VEN APP logo and does not connect to the mobile app, Firebase, Django, or notification backend yet. You can connect those later after deployment.

## Deploy on Render

1. Extract this ZIP.
2. Push the contents of this folder (the `index.html` file must be at repository root) to a new GitHub repository.
3. In Render choose **New + → Static Site** and connect that repository.
4. Use these settings:
   - **Name:** `ven-app-official-website`
   - **Branch:** `main`
   - **Root Directory:** leave blank
   - **Build Command:** leave blank
   - **Publish Directory:** `.`
5. Click **Create Static Site**.

The included `render.yaml` also describes a static-site service for Blueprint deployment.

## Included

- Responsive landing page with mobile navigation
- Supplied official logo, favicon and social preview image
- English / Amharic language toggle
- About, experience, highlights, FAQ and contact/return-to-top sections
- Basic SEO metadata, `robots.txt`, `sitemap.xml`, and security headers
- No build step, server, database, or environment variables required

## Before public launch

- Add the final official app download links when available.
- Add verified support contact details and approved privacy-policy URL.
- Review all public-facing wording and legal notices.
- Connect the app and backend only after the public website is deployed and tested.

No app-store URL, support email, privacy-policy URL, analytics ID, or API endpoint has been invented or embedded.
