// Wardwise EduConsult: saves each registration as a new row in this Google Sheet,
// with a one-tap "Send WhatsApp" link that opens a ready-written message to the student.
// Paste this whole file into Extensions > Apps Script (see README.md).

var SHEET_NAME = "Registrations";
var HEADERS = ["Date", "Full name", "Course", "Faculty", "Phone", "WhatsApp number", "Message sent?", "JAMB subjects", "Send WhatsApp", "School"];

// The message the student receives. {name}, {course}, {school} and {jamb} are filled in for each person.
var MESSAGE =
  "Hello {name}, thank you for registering with Wardwise EduConsult to study {course}{school}.\n\n" +
  "{jamb}" +
  "We'll guide you on cut-off marks and the universities that offer your course. Reply here with any questions.\n\n" +
  "Reply STOP if you don't want more messages.";

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000); // one row at a time, so two people never overwrite each other
  try {
    var p = (e && e.parameter) || {};
    if (p.website) return reply({ ok: true }); // spam trap filled: pretend success, save nothing

    var name = clean(p.name, 80);
    var course = clean(p.course, 120);
    var faculty = clean(p.faculty, 80);
    var jamb = clean(p.jamb, 300);
    var school = clean(p.school, 120);
    var phone = String(p.phone || "").replace(/\D/g, "");
    var whatsapp = String(p.whatsapp || "").replace(/\D/g, "");

    if (name.length < 4 || !course || !/^0[789][01]\d{8}$/.test(phone) || !/^234[789][01]\d{8}$/.test(whatsapp)) {
      return reply({ ok: false, error: "invalid" });
    }

    var sheet = getSheet();
    sheet.appendRow([new Date(), name, course, faculty, "'" + phone, "'" + whatsapp, "No", jamb, "", school]);
    var link = SpreadsheetApp.newRichTextValue().setText("Send WhatsApp").setLinkUrl(whatsappLink(whatsapp, name, course, jamb, school)).build();
    sheet.getRange(sheet.getLastRow(), 9).setRichTextValue(link);
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: "server" });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return reply({ ok: true, message: "Wardwise EduConsult registration is running." });
}

function whatsappLink(whatsapp, name, course, jamb, school) {
  var sch = String(school || "").replace(/^'/, "");
  var first = String(name).replace(/^'/, "").split(" ")[0];
  var text = MESSAGE
    .replace("{name}", first)
    .replace("{course}", String(course).replace(/^'/, ""))
    .replace("{school}", sch && sch !== "Not sure yet" ? " at " + sch : "")
    .replace("{jamb}", jamb ? "Usual JAMB subjects: " + String(jamb).replace(/^'/, "") + ".\n\n" : "");
  return "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(text);
}

function getSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0 || sheet.getLastColumn() < HEADERS.length) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS])
      .setFontWeight("bold").setBackground("#123B34").setFontColor("#FFFFFF");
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
