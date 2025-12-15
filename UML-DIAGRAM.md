export function generateSignature(payload, secret) {

    const encoder = new TextEncoder();
    const data = encoder.encode(JSON.stringify(payload) + secret);
    return btoa(String.fromCharCode(...new Uint8Array(data)));
}# 🏗️ Wayl Payment Integration - UML Architecture Diagram

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT (Browser)                          │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    Frontend Layer                          │  │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │  │
│  │  │ index.html   │  │ products.js  │  │ products.css │   │  │
│  │  └──────┬───────┘  └──────┬───────┘  └──────────────┘   │  │
│  │         │                  │                             │  │
│  │         └──────────────────┘                             │  │
│  │                    │                                      │  │
│  │                    ▼                                      │  │
│  │         ┌────────────────────┐                           │  │
│  │         │  wayl-config.js    │                           │  │
│  │         │  (Configuration)    │                           │  │
│  │         └──────────┬─────────┘                           │  │
│  └────────────────────┼────────────────────────────────────┘  │
│                       │                                         │
│                       │ HTTP Requests                           │
└───────────────────────┼─────────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND SERVER (Node.js)                      │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              webhook-server.js (Express)                  │  │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │  │
│  │  │   Routes    │  │ Middleware   │  │   Storage    │   │  │
│  │  │             │  │             │  │              │   │  │
│  │  │ POST /webhook│ │ CORS        │  │ paymentStatus│   │  │
│  │  │ GET /payment│ │ body-parser  │  │ es {}        │   │  │
│  │  │ POST /api/  │ │             │  │              │   │  │
│  │  │ create-link │ │             │  │              │   │  │
│  │  │ GET /health │ │             │  │              │   │  │
│  │  └──────┬──────┘  └──────────────┘  └──────────────┘   │  │
│  │         │                                                │  │
│  │         │ Uses                                           │  │
│  │         ▼                                                │  │
│  │  ┌────────────────────┐                                 │  │
│  │  │    wayl-api.js     │                                 │  │
│  │  │  (Service Layer)   │                                 │  │
│  │  │                    │                                 │  │
│  │  │ • createPaymentLink│                                 │  │
│  │  │ • verifySignature  │                                 │  │
│  │  │ • processWebhook   │                                 │  │
│  │  └──────────┬─────────┘                                 │  │
│  └─────────────┼────────────────────────────────────────────┘  │
│                │                                                 │
│                │ HTTPS API Calls                                │
└────────────────┼─────────────────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────────────────┐
│                    WAYL PAYMENT API                               │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              https://api.thewayl.com                      │  │
│  │                                                            │  │
│  │  POST /api/v1/links    → Create Payment Link               │  │
│  │  Webhook Callbacks    → Payment Status Updates            │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Class Diagram (JavaScript Modules)

```
┌─────────────────────────────────────────────────────────────┐
│                      wayl-config.js                         │
│  ────────────────────────────────────────────────────────  │
│  + WAYL_API_KEY: string                                     │
│  + WAYL_API_BASE: string                                    │
│  + WEBHOOK_SECRET: string                                   │
│  + WEBHOOK_URL: string                                      │
│  + REDIRECT_URL: string                                     │
│  ────────────────────────────────────────────────────────  │
│  + generateSignature(payload, secret): string               │
│  + verifySignature(payload, sig, secret): boolean          │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                      wayl-api.js                             │
│  ────────────────────────────────────────────────────────  │
│  - WAYL_API_KEY: string                                     │
│  - WAYL_API_BASE: string                                    │
│  ────────────────────────────────────────────────────────  │
│  + createPaymentLink(requestBody): Promise<Object>          │
│  + verifyWebhookSignature(payload, sig, secret): boolean  │
│  + processWebhook(webhookBody): Object                     │
└─────────────────────────────────────────────────────────────┘
                              ▲
                              │ uses
                              │
┌─────────────────────────────────────────────────────────────┐
│                  webhook-server.js                          │
│  ────────────────────────────────────────────────────────  │
│  - app: Express                                             │
│  - PORT: number                                             │
│  - WEBHOOK_SECRET: string                                   │
│  - paymentStatuses: Object                                   │
│  ────────────────────────────────────────────────────────  │
│  + POST /webhook(req, res): void                            │
│  + GET /payment-status/:id(req, res): void                 │
│  + POST /api/create-link(req, res): void                    │
│  + GET /health(req, res): void                               │
│  + listen(port): void                                       │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                      products.js                             │
│  ────────────────────────────────────────────────────────  │
│  - products: Array<Product>                                 │
│  ────────────────────────────────────────────────────────  │
│  + displayProducts(): void                                 │
│  + isProductPurchased(id): boolean                          │
│  + markProductAsPurchased(id): void                        │
│  + createPaymentLink(product): Promise<void>                │
│  + checkPaymentSuccess(): void                             │
│  + downloadProduct(product): void                          │
│  + showMessage(text, type): void                           │
└─────────────────────────────────────────────────────────────┘
```

---

## Sequence Diagram: Payment Flow

```
User          Browser         Server          Wayl API
 │              │               │                │
 │  Click Buy   │               │                │
 │─────────────>│               │                │
 │              │  POST /api/   │                │
 │              │  create-link  │                │
 │              │──────────────>│                │
 │              │               │  POST /api/v1/ │
 │              │               │  /links        │
 │              │               │───────────────>│
 │              │               │                │
 │              │               │  Payment Link │
 │              │               │<───────────────│
 │              │  Payment Link │                │
 │              │<──────────────│                │
 │              │               │                │
 │  Redirect    │               │                │
 │<─────────────│               │                │
 │              │               │                │
 │  Pay on      │               │                │
 │  Wayl Page   │               │                │
 │──────────────┼───────────────┼──────────────>│
 │              │               │                │
 │              │               │  Webhook POST  │
 │              │               │<───────────────│
 │              │               │                │
 │  Redirect    │               │                │
 │<─────────────┼───────────────┼────────────────│
 │              │               │                │
 │  Check       │               │                │
 │  Status      │               │                │
 │─────────────>│               │                │
 │              │  GET /payment │                │
 │              │  -status/:id  │                │
 │              │──────────────>│                │
 │              │  Status       │                │
 │              │<──────────────│                │
 │  Show        │               │                │
 │  Success     │               │                │
 │<─────────────│               │                │
```

---

## Component Diagram

```
┌──────────────────────────────────────────────────────────────┐
│                    Application Components                      │
├──────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐      ┌──────────────┐      ┌───────────┐ │
│  │  Frontend    │      │   Backend    │      │  Wayl API │ │
│  │  Component   │◄────►│  Component   │◄────►│ Component │ │
│  │              │      │              │      │           │ │
│  │ • UI/UX      │      │ • Routes      │      │ • Payment │ │
│  │ • Products    │      │ • Webhooks    │      │ • Webhooks │ │
│  │ • Payment    │      │ • API Proxy  │      │           │ │
│  │   Flow       │      │ • Storage    │      │           │ │
│  └──────────────┘      └──────────────┘      └───────────┘ │
│                                                               │
│  ┌──────────────┐      ┌──────────────┐                    │
│  │  Config      │      │  API Service │                    │
│  │  Component   │◄────►│  Component   │                    │
│  │              │      │              │                    │
│  │ • Secrets    │      │ • API Calls  │                    │
│  │ • URLs       │      │ • Validation │                    │
│  │ • Constants  │      │ • Processing │                    │
│  └──────────────┘      └──────────────┘                    │
│                                                               │
└──────────────────────────────────────────────────────────────┘
```

---

## Data Flow Diagram

```
┌─────────┐
│  User   │
└────┬────┘
     │
     │ 1. Select Product
     ▼
┌─────────────────┐
│  products.js    │
│  - products[]   │
│  - localStorage │
└────┬────────────┘
     │
     │ 2. Create Payment Request
     ▼
┌─────────────────┐
│  wayl-config.js │
│  - API Config   │
└────┬────────────┘
     │
     │ 3. POST /api/create-link
     ▼
┌─────────────────┐
│ webhook-server  │
│  - Routes       │
└────┬────────────┘
     │
     │ 4. Call Wayl API
     ▼
┌─────────────────┐
│   wayl-api.js   │
│  - API Service  │
└────┬────────────┘
     │
     │ 5. HTTPS Request
     ▼
┌─────────────────┐
│   Wayl API      │
│  - Payment Link  │
└────┬────────────┘
     │
     │ 6. Return Payment URL
     ▼
┌─────────────────┐
│  User Browser   │
│  - Redirect     │
└────┬────────────┘
     │
     │ 7. Complete Payment
     ▼
┌─────────────────┐
│   Wayl API      │
│  - Process      │
└────┬────────────┘
     │
     │ 8. Webhook Callback
     ▼
┌─────────────────┐
│ webhook-server  │
│  - /webhook     │
└────┬────────────┘
     │
     │ 9. Verify & Store
     ▼
┌─────────────────┐
│   wayl-api.js   │
│  - Verify       │
└────┬────────────┘
     │
     │ 10. Store Status
     ▼
┌─────────────────┐
│ paymentStatuses │
│  - In-Memory    │
└────┬────────────┘
     │
     │ 11. Redirect User
     ▼
┌─────────────────┐
│  User Browser   │
│  - Success Page │
└─────────────────┘
```

---

## State Diagram: Payment Status

```
┌─────────┐
│  Start  │
└────┬────┘
     │
     │ User Clicks Buy
     ▼
┌──────────────┐
│  Processing  │
│  - Button    │
│    Disabled  │
└────┬─────────┘
     │
     │ API Call
     ▼
┌──────────────┐
│  Redirecting │
│  - To Wayl   │
│    Payment   │
└────┬─────────┘
     │
     │ User Pays
     ▼
┌──────────────┐
│  Pending     │
│  - Waiting   │
│    Webhook   │
└────┬─────────┘
     │
     │ Webhook Received
     ▼
┌──────────────┐
│  Complete    │
│  - Purchased │
│  - Download  │
│    Available │
└──────────────┘
```

---

## File Dependencies Graph

```
wayl-config.js
    │
    ├──► products.js (imports config)
    │
    └──► wayl-api.js (uses constants)

wayl-api.js
    │
    └──► webhook-server.js (imports functions)

products.js
    │
    ├──► wayl-config.js (imports)
    │
    └──► index.html (script tag)

webhook-server.js
    │
    ├──► wayl-api.js (imports)
    │
    └──► package.json (dependencies)

index.html
    │
    ├──► products.js (script)
    │
    └──► products.css (link)
```

---

## Notes

- **Solid arrows (───►)**: Direct dependency/import
- **Dashed arrows (- - -►)**: HTTP/API communication
- **Modules**: Each file is a separate module
- **Services**: wayl-api.js acts as a service layer
- **Separation**: Clear separation between frontend, backend, and external API

