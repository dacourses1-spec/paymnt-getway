# 🚀 Deploy to Vercel - Guide

## ✅ What Changed?

**You DON'T need Express anymore!** Vercel uses **Serverless Functions** instead.

## 📁 New Structure

```
js/
├── api/                    # Vercel Serverless Functions
│   ├── webhook.js          # POST /api/webhook
│   ├── create-link.js      # POST /api/create-link
│   ├── payment-status.js   # GET /api/payment-status
│   └── health.js           # GET /api/health
├── vercel.json             # Vercel configuration
├── wayl-api.js             # Wayl API service (unchanged)
├── wayl-config.js          # Configuration (unchanged)
├── products.js             # Frontend (update API URLs)
└── index.html              # Frontend (unchanged)
```

## 🔧 Setup Steps

### 1. Install Vercel CLI (if not installed)
```bash
npm i -g vercel
```

### 2. Login to Vercel
```bash
vercel login
```

### 3. Deploy to Vercel
```bash
vercel
```

Or deploy to production:
```bash
vercel --prod
```

## 🌐 Environment Variables

Set these in Vercel Dashboard → Settings → Environment Variables:

```
WAYL_API_KEY=your-api-key-here
WEBHOOK_SECRET=your-webhook-secret-here
```

## 📝 Update Frontend URLs

In `products.js`, update the API URLs:

**Before (Local):**
```javascript
const response = await fetch('http://localhost:3001/api/create-link', {
```

**After (Vercel):**
```javascript
const API_BASE = window.location.origin; // Auto-detect Vercel URL
const response = await fetch(`${API_BASE}/api/create-link`, {
```

## 🔗 API Endpoints

After deployment, your endpoints will be:

- `https://your-project.vercel.app/api/webhook` - Webhook endpoint
- `https://your-project.vercel.app/api/create-link` - Create payment link
- `https://your-project.vercel.app/api/payment-status` - Get payment status
- `https://your-project.vercel.app/api/health` - Health check

## 🎯 Update Webhook URL in Wayl Dashboard

After deployment, update your webhook URL in Wayl dashboard to:
```
https://your-project.vercel.app/api/webhook
```

## 📦 Dependencies

**You can remove Express from package.json** (it's not needed for Vercel):

```json
{
  "dependencies": {
    "@vercel/node": "^3.0.0"
  }
}
```

But keep it if you want to test locally with `webhook-server.js`.

## 🧪 Test Locally with Vercel

```bash
vercel dev
```

This runs your Vercel functions locally!

## ✅ Benefits of Vercel

- ✅ No Express needed
- ✅ Serverless (auto-scales)
- ✅ Free tier available
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Easy deployment

## 🚫 What You DON'T Need Anymore

- ❌ Express server (`webhook-server.js` - keep for local testing only)
- ❌ `npm start` command (use `vercel dev` instead)
- ❌ Port management (Vercel handles it)
- ❌ CORS middleware (handled in functions)

