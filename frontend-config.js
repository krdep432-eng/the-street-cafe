/**
 * frontend-config.js
 * The ONLY place where the backend URL is written. Shared by index.html and dashboard.html.
 *
 * Replace the value below with your Apps Script Web App URL
 * (Apps Script > Deploy > Manage deployments > Web app URL, ends with /exec).
 *
 * This URL is public by nature. Never put OWNER_ACCESS_KEY, SIGNING_SECRET or
 * SPREADSHEET_ID in any frontend file.
 */
window.LOC_CONFIG = Object.freeze({
  API_URL: 'https://script.google.com/macros/s/AKfycbxSjFCbuO-FOcjei0r6L1FwhjVghX0X9RHJ7IeP9o0V8Qrv4aqyafcx4581n42dS3Q/exec'
});
