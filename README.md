# Sparrow Food

An Angular 19 frontend and Node.js/Express backend, configured for Netlify and Render deployment.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Git

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sparrow-food
   ```

2. **Install dependencies**
   ```bash
   # Frontend
   npm install

   # Backend
   cd backend
   npm install
   cd ..
   ```

3. **Environment Setup**
   ```bash
   # Copy environment template
   cp backend/.env.example backend/.env

   # Edit backend/.env with your values
   nano backend/.env
   ```

4. **Start development servers**
   ```bash
   # Terminal 1: Backend
   cd backend && npm run dev

   # Terminal 2: Frontend
   npm start
   ```

5. **Access the application**
   - Frontend: http://localhost:4200
   - Backend API: http://localhost:5000

## Production Deployment: Netlify + Render

The repository includes `netlify.toml` and `render.yaml` for this deployment:

1. Connect the repository to Netlify and deploy from the `main` branch. Netlify builds with `npm run build:prod` and publishes `dist/mahalaxmi-enterprises/browser`.
2. Create a Render Blueprint from `render.yaml`. The backend service uses `backend/`, installs with `npm ci`, and checks `/health`.
3. In the Render service settings, set `EMAIL_API_KEY` and `CONTACT_EMAIL`. Set `ALLOWED_ORIGINS` to the exact HTTPS URL(s) of the Netlify site and any production custom domain, separated by commas.
4. Confirm the Render service URL is `https://sparrow-food-backend.onrender.com`. If Render assigned another URL, update `apiUrl` in `src/environments/environment.prod.ts` and redeploy Netlify.
5. After both deployments finish, open the site, test navigation/refresh on nested pages, and submit each email form. Check the backend `/health` endpoint and Render logs.

The Render free plan may suspend an idle service, so the first API request after inactivity can be delayed. Upgrade the service if this is unacceptable for production traffic.

The Netlify build is a client-rendered static Angular app; it does not run the Angular SSR server.

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```env
# Environment
NODE_ENV=production
PORT=5000

# Email Configuration
EMAIL_API_KEY=your-resend-api-key
CONTACT_EMAIL=contact@sparrowfood.com

# Security
ALLOWED_ORIGINS=https://your-netlify-site.netlify.app,https://yourdomain.com
LOG_LEVEL=info

# Monitoring (Optional)
SENTRY_DSN=your-sentry-dsn
```

#### Frontend (environment.prod.ts)
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://your-api-domain.com/api',
  sentryDsn: 'your-sentry-dsn'
};
```

## 🔒 Security Features

- ✅ Helmet.js security headers
- ✅ CORS protection with allowed origins
- ✅ Rate limiting (10 email requests per 15 minutes per IP)
- ✅ Input validation with Joi
- ✅ XSS protection via input sanitization
- ✅ HTTPS enforcement in production
- ✅ Secure email credentials via environment variables

## 📊 Monitoring & Logging

- ✅ Winston structured logging (file + console)
- ✅ Morgan HTTP request logging
- ✅ Sentry error tracking
- ✅ Health check endpoint (`/health`)
- ✅ PM2 process monitoring

## CI

```bash
# Run tests and build
npm test -- --watch=false --browsers=ChromeHeadless
npm run build:prod
```

GitHub Actions runs these checks. Configure Netlify and Render to deploy from their connected Git repository.

## 🧪 Testing

```bash
# Run unit tests
npm test

# Run tests in CI mode
npm test -- --watch=false --browsers=ChromeHeadless
```

## 📁 Project Structure

```
sparrow-food/
├── src/
│   ├── app/
│   │   ├── components/     # Angular components
│   │   ├── services/       # Angular services
│   │   └── environments/   # Environment configs
│   └── assets/            # Static assets
├── backend/
│   ├── server.js          # Express server
│   ├── package.json       # Backend dependencies
│   └── .env.example       # Environment template
├── dist/                  # Build output
├── Dockerfile             # Multi-stage Docker build
├── docker-compose.yml     # Docker orchestration
├── ecosystem.config.js    # PM2 configuration
└── .github/workflows/     # CI/CD pipelines
```

## 🔧 Development Scripts

```bash
# Development
npm start              # Start dev server
npm run build          # Development build
npm test               # Run tests

# Production
npm run build:prod     # Production static build
npm run preview        # Build and preview locally

# Utilities
npm run optimize-images # Image optimization
```

## Production Checklist

- [ ] Set `EMAIL_API_KEY`, `CONTACT_EMAIL`, and the exact `ALLOWED_ORIGINS` in Render.
- [ ] Confirm the Render URL matches the production `apiUrl` in `src/environments/environment.prod.ts`.
- [ ] Deploy the Netlify site and verify its assigned URL/custom domain.
- [ ] Verify `/health`, nested-route refreshes, and all email forms on the live site.
- [ ] Configure a Sentry DSN and monitoring alerts if required.

### Monitoring ✅
- [ ] Error tracking (Sentry)
- [ ] Logging configured
- [ ] Health endpoints responding
- [ ] Performance metrics collected

## 🆘 Troubleshooting

### Common Issues

1. **Build fails**
   ```bash
   rm -rf node_modules dist
   npm install
   npm run build:prod
   ```

2. **Email not sending**
   - Check Gmail app password
   - Verify environment variables
   - Check server logs

3. **CORS errors**
   - Update ALLOWED_ORIGINS in .env
   - Restart backend service

4. **Performance issues**
   ```bash
   npm run optimize-images
   npm run build:prod
   ```

## 📞 Support

For issues or questions:
- Check the logs in `backend/logs/`
- Review GitHub Actions output
- Check health endpoint: `/health`

## 📄 License

This project is licensed under the ISC License.

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
