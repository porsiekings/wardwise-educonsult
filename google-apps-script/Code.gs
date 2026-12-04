// Wardwise EduConsult: saves each registration as a new row in this Google Sheet.
// Paste this whole file into Extensions > Apps Script (see README.md).

var SHEET_NAME = "Registrations";
var HEADERS = ["Date", "Full name", "Course", "Faculty", "Phone", "WhatsApp number", "Message sent?"];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000); // one row at a time, so two people never overwrite each other
  try {
    var p = (e && e.parameter) || {};
    if (p.website) return reply({ ok: true }); // spam trap filled: pretend success, save nothing

    var name = clean(p.name, 80);
    var course = clean(p.course, 120);
    var faculty = clean(p.faculty, 80);
    var phone = String(p.phone || "").replace(/\D/g, "");
    var whatsapp = String(p.whatsapp || "").replace(/\D/g, "");

    if (name.length < 4 || !course || !/^0[789][01]\d{8}$/.test(phone) || !/^234[789][01]\d{8}$/.test(whatsapp)) {
      return reply({ ok: false, error: "invalid" });
    }

    var sheet = getSheet();
    sheet.appendRow([new Date(), name, course, faculty, "'" + phone, "'" + whatsapp, "No"]);
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: "server" });
  } finally {
    lock.releaseLock();
  }
}

// Opening the link in a browser just shows that it works
function doGet() {
  return reply({ ok: true, message: "Wardwise EduConsult registration is running." });
}

function getSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold").setBackground("#123B34").setFontColor("#FFFFFF");
    sheet.setFrozenRows(1);
    sheet.getRange("A:A").setNumberFormat("d mmm yyyy, h:mm am/pm");
  }
  return sheet;
}

// Run once from the editor to create the Registrations tab and headers
function setup() {
  getSheet();
}

// Trim, limit length, and stop text that starts with = + - @ from running as a formula
function clean(value, max) {
  var s = String(value || "").replace(/\s+/g, " ").trim().slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
