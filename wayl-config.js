export const WAYL_API_KEY = "WWI2LZxl51giAqxffsl4Dw==:8wTmnJpGrBt8vrpeAmqerVpmWplcYXp58fIanNs1Iv7c7dPBgyR/Pz5pp4Oh99F9RrwDHRQmzEjCVYAoNVuWE0oDrmPXGXbhsJM0C97ooJiHWiyhhS01146entAjMOqHchxkBJxjfOuFJCLwlEwd1VycObwtDrw9nNWJ38nHero=";

export const WAYL_API_BASE = "https://api.thewayl.com";
export const WEBHOOK_SECRET = "my-webhook-secret-key-12345";

// Dynamic URLs - works for both local and Vercel
export const WEBHOOK_URL = typeof window !== 'undefined'
    ? `${window.location.origin}/api/webhook`
    : process.env.WEBHOOK_URL || "http://localhost:3001/api/webhook";

export const REDIRECT_URL = typeof window !== 'undefined'
    ? window.location.origin + window.location.pathname
    : "http://localhost:8080/index.html";
