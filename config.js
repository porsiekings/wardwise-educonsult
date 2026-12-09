// Google Apps Script web app link (saves registrations to the "Wardwise EduConsult Registrations" Google Sheet).
// If you ever redeploy as a NEW deployment, paste the new link here.
// Your WhatsApp number for the "Chat with us" button (234 + number without the first 0).
window.BUSINESS_WHATSAPP = "2347069134053";

// JAMB 2027 UTME dates for the countdown (from JAMB's 2027 activity schedule on jamb.gov.ng, read 9 Dec 2026).
// +01:00 is Nigerian time (WAT). Change these if JAMB announces new dates.
window.JAMB_DATES = {
  epinClose: "2027-01-15T18:00:00+01:00",   // last day to buy the ePIN (JAMB homepage shows 15 Jan, 6pm)
  regClose: "2027-01-17T23:59:00+01:00",    // close of registration (activity schedule)
  epinLabel: "15 Jan 2027, 6pm",
  regLabel: "17 Jan 2027",
  utmeLabel: "15–25 Mar 2027"
};

window.SHEET_URL = "https://script.google.com/macros/s/AKfycbz2RJtPlD5ZKVo7gAqBMS1suaCY4be8tlA8-hKOxuz8XVq8NqsFnhcprLWALwzAhhw/exec";
