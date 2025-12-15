# 🗺️ Wayl Payment Integration - Development Roadmap

## Project Overview
Build a complete payment integration system using Wayl API with webhook support, product management, and payment processing.

---

## Phase 1: Project Setup & Configuration 📦

### Step 1.1: Initialize Project
- [ ] Create project directory
- [ ] Initialize npm: `npm init -y`
- [ ] Create `.gitignore` file
- [ ] Create `README.md` with project description

### Step 1.2: Install Dependencies
- [ ] Install Express: `npm install express`
- [ ] Install CORS: `npm install cors`
- [ ] Install body-parser: `npm install body-parser`
- [ ] Update `package.json` scripts

### Step 1.3: Create Configuration File
- [ ] Create `wayl-config.js`
- [ ] Add Wayl API key constant
- [ ] Add Wayl API base URL
- [ ] Add webhook secret
- [ ] Add webhook URL configuration
- [ ] Add redirect URL configuration
- [ ] Export configuration constants

---

## Phase 2: Wayl API Service Layer 🔌

### Step 2.1: Create Wayl API Service File
- [ ] Create `wayl-api.js`
- [ ] Import required modules (crypto)
- [ ] Add Wayl API configuration constants

### Step 2.2: Implement Payment Link Creation
- [ ] Create `createPaymentLink()` function
- [ ] Build API request with proper headers
- [ ] Add request body validation
- [ ] Handle API response (success/error)
- [ ] Add error logging with detailed messages
- [ ] Return structured response object

### Step 2.3: Implement Webhook Verification
- [ ] Create `verifyWebhookSignature()` function
- [ ] Extract signature from headers
- [ ] Generate expected signature using HMAC-SHA256
- [ ] Compare signatures securely
- [ ] Return verification result

### Step 2.4: Implement Webhook Processing
- [ ] Create `processWebhook()` function
- [ ] Extract reference ID from payload
- [ ] Extract payment status
- [ ] Check if payment is complete
- [ ] Return structured webhook data

### Step 2.5: Export Functions
- [ ] Export `createPaymentLink`
- [ ] Export `verifyWebhookSignature`
- [ ] Export `processWebhook`
- [ ] Export configuration constants

---

## Phase 3: Backend Server Setup 🖥️

### Step 3.1: Create Express Server
- [ ] Create `webhook-server.js`
- [ ] Import Express, CORS, body-parser
- [ ] Import Wayl API functions
- [ ] Initialize Express app
- [ ] Configure CORS middleware
- [ ] Configure body-parser middleware

### Step 3.2: Setup Server Configuration
- [ ] Define server port (3001)
- [ ] Define webhook secret
- [ ] Create payment statuses storage (in-memory)

### Step 3.3: Implement Webhook Endpoint
- [ ] Create POST `/webhook` route
- [ ] Log incoming webhook requests
- [ ] Extract signature from headers
- [ ] Verify webhook signature
- [ ] Process webhook payload
- [ ] Store payment status if complete
- [ ] Return 200 response

### Step 3.4: Implement Payment Status Endpoint
- [ ] Create GET `/payment-status/:referenceId` route
- [ ] Extract reference ID from params
- [ ] Lookup payment status
- [ ] Return status or not found message

### Step 3.5: Implement Payment Link Proxy
- [ ] Create POST `/api/create-link` route
- [ ] Accept request body
- [ ] Call `createPaymentLink()` from wayl-api
- [ ] Return success or error response
- [ ] Handle CORS issues

### Step 3.6: Add Utility Endpoints
- [ ] Create GET `/webhook` (informational)
- [ ] Create GET `/health` (health check)
- [ ] Add proper responses

### Step 3.7: Start Server
- [ ] Add `app.listen()` with port
- [ ] Add startup console logs
- [ ] Test server startup

---

## Phase 4: Frontend - Product Management 🎨

### Step 4.1: Create HTML Structure
- [ ] Create `index.html` or `products.html`
- [ ] Add HTML5 doctype and meta tags
- [ ] Create container div
- [ ] Add products grid container
- [ ] Add message display area
- [ ] Link CSS file
- [ ] Link JavaScript file as module

### Step 4.2: Create CSS Styling
- [ ] Create `products.css` or `style.css`
- [ ] Style container and layout
- [ ] Style product cards
- [ ] Style buttons (Buy Now / Download)
- [ ] Style message notifications
- [ ] Add responsive design
- [ ] Add hover effects

### Step 4.3: Create Product Data
- [ ] Create products array in `products.js`
- [ ] Add product objects with: id, name, description, price, image
- [ ] Define at least 2 sample products

### Step 4.4: Implement Product Display
- [ ] Create `displayProducts()` function
- [ ] Clear products container
- [ ] Loop through products array
- [ ] Check if product is purchased (localStorage)
- [ ] Create product card HTML
- [ ] Append cards to container
- [ ] Add event listeners to buttons

### Step 4.5: Implement Purchase Status
- [ ] Create `isProductPurchased()` function
- [ ] Read from localStorage
- [ ] Check if product ID exists
- [ ] Return boolean

### Step 4.6: Implement Mark as Purchased
- [ ] Create `markProductAsPurchased()` function
- [ ] Read existing purchased products
- [ ] Add product ID if not exists
- [ ] Save to localStorage

---

## Phase 5: Frontend - Payment Integration 💳

### Step 5.1: Import Configuration
- [ ] Import from `wayl-config.js`
- [ ] Import API_KEY, WEBHOOK_URL, REDIRECT_URL, etc.

### Step 5.2: Implement Payment Link Creation
- [ ] Create `createPaymentLink()` async function
- [ ] Disable buy button
- [ ] Show "Processing..." message
- [ ] Generate unique reference ID
- [ ] Build request body with:
  - [ ] referenceId
  - [ ] total amount
  - [ ] currency (IQD)
  - [ ] lineItem array with: label, amount, type, image
  - [ ] webhookUrl
  - [ ] webhookSecret
  - [ ] redirectionUrl
  - [ ] customParameter (product ID)
- [ ] Send POST request to `/api/create-link`
- [ ] Handle response
- [ ] Store payment info in sessionStorage
- [ ] Redirect to payment URL
- [ ] Handle errors

### Step 5.3: Implement Payment Success Check
- [ ] Create `checkPaymentSuccess()` function
- [ ] Parse URL parameters
- [ ] Check for success flag
- [ ] Check for referenceId
- [ ] Verify payment status via API
- [ ] Mark product as purchased
- [ ] Show success message
- [ ] Refresh product display
- [ ] Clean URL

### Step 5.4: Implement Download Function
- [ ] Create `downloadProduct()` function
- [ ] Create download content
- [ ] Create Blob from content
- [ ] Create download link
- [ ] Trigger download
- [ ] Show success message

### Step 5.5: Implement Message Display
- [ ] Create `showMessage()` function
- [ ] Set message text
- [ ] Set message type (success/error/info)
- [ ] Display message
- [ ] Auto-hide after 5 seconds

---

## Phase 6: Integration & Testing 🧪

### Step 6.1: Test Server Startup
- [ ] Run `npm start`
- [ ] Verify server starts on port 3001
- [ ] Test `/health` endpoint
- [ ] Test `/webhook` GET endpoint

### Step 6.2: Test Payment Link Creation
- [ ] Start server
- [ ] Open frontend in browser
- [ ] Click "Buy Now" button
- [ ] Verify request sent to server
- [ ] Verify server calls Wayl API
- [ ] Verify response handling
- [ ] Check for errors in console

### Step 6.3: Test Webhook Reception
- [ ] Use webhook testing tool (e.g., ngrok)
- [ ] Send test webhook to `/webhook`
- [ ] Verify signature verification
- [ ] Verify payment status storage
- [ ] Check console logs

### Step 6.4: Test Payment Flow
- [ ] Complete full payment flow
- [ ] Verify redirect after payment
- [ ] Verify product marked as purchased
- [ ] Verify download button appears
- [ ] Test download functionality

### Step 6.5: Error Handling
- [ ] Test with invalid API key
- [ ] Test with missing fields
- [ ] Test with network errors
- [ ] Verify error messages displayed
- [ ] Verify button states reset

---

## Phase 7: Optimization & Polish ✨

### Step 7.1: Code Organization
- [ ] Review code structure
- [ ] Add comments where needed
- [ ] Remove console.logs (or use logger)
- [ ] Format code consistently

### Step 7.2: Error Handling Enhancement
- [ ] Add try-catch blocks
- [ ] Add user-friendly error messages
- [ ] Add retry logic for API calls
- [ ] Add timeout handling

### Step 7.3: Security Improvements
- [ ] Move secrets to environment variables
- [ ] Add input validation
- [ ] Add rate limiting
- [ ] Implement proper signature verification

### Step 7.4: Performance Optimization
- [ ] Optimize API calls
- [ ] Add caching where appropriate
- [ ] Minimize localStorage operations
- [ ] Optimize DOM updates

### Step 7.5: Documentation
- [ ] Update README with setup instructions
- [ ] Add API documentation
- [ ] Add code comments
- [ ] Create deployment guide

---

## Phase 8: Deployment 🚀

### Step 8.1: Environment Setup
- [ ] Create `.env` file
- [ ] Move secrets to environment variables
- [ ] Update code to use env variables
- [ ] Add `.env` to `.gitignore`

### Step 8.2: Production Configuration
- [ ] Update webhook URL to production
- [ ] Update redirect URL to production
- [ ] Configure CORS for production domain
- [ ] Update API endpoints if needed

### Step 8.3: Database Integration (Optional)
- [ ] Replace in-memory storage with database
- [ ] Add payment status persistence
- [ ] Add user management
- [ ] Add transaction logging

### Step 8.4: Deployment
- [ ] Choose hosting platform
- [ ] Deploy backend server
- [ ] Deploy frontend
- [ ] Configure domain and SSL
- [ ] Test production environment

---

## File Structure
```
js/
├── wayl-config.js          # Configuration constants
├── wayl-api.js            # Wayl API service layer
├── webhook-server.js      # Express server
├── products.js            # Frontend product logic
├── index.html             # Main HTML file
├── products.html          # Products page
├── products.css           # Product styles
├── style.css              # General styles
├── package.json           # Dependencies
└── ROADMAP.md            # This file
```

---

## Quick Start Commands
```bash
# Install dependencies
npm install

# Start webhook server
npm start

# Start frontend server (in another terminal)
npm run serve
```

---

## Notes
- Each step should be completed and tested before moving to the next
- Use version control (Git) to track changes
- Test thoroughly at each phase
- Keep code modular and reusable

