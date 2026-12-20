# Netlify + Render Production Checklist

## Before deployment

- [ ] Connect the repository to Netlify and Render.
- [ ] Confirm the Netlify build publishes `dist/mahalaxmi-enterprises/browser`.
- [ ] Rotate any live credentials previously stored in the tracked `.env` files; removing them from the current Git version does not erase Git history.
- [ ] Set Render `EMAIL_API_KEY` and `CONTACT_EMAIL` as service environment variables.
- [ ] Set Render `ALLOWED_ORIGINS` to the exact Netlify site URL and production custom domain.
- [ ] Confirm `src/environments/environment.prod.ts` points to the Render service URL.

## After deployment

- [ ] Open the Netlify site and verify the home page and each nested route.
- [ ] Refresh a nested route and verify it resolves to the Angular app.
- [ ] Open the Render `/health` endpoint and verify it reports `healthy`.
- [ ] Test price-list, contact, and product-inquiry forms end to end.
- [ ] Check browser console, Netlify deploy logs, and Render logs for errors.
- [ ] Verify the custom domain and HTTPS certificate, if using a custom domain.
- [ ] Configure Sentry and monitoring alerts if required.

## Current status

The deployment configuration and frontend build are prepared, but production readiness is not confirmed until the platform environment variables, live URLs, and end-to-end checks above are completed.
