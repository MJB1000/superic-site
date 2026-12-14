/**
 * @OnlyCurrentDoc
 *
 * SuperIC website signups → this Google Sheet.
 *
 * The website's /api/subscribe function (api/subscribe.ts) POSTs
 * { email, source } here; each new email becomes one row on the "Signups" tab:
 *   Signed up | Email | Form
 * An email that is already listed is not added twice.
 *
 * Setup (once): open the sheet → Extensions → Apps Script → replace everything
 * with this file → Save → Deploy → New deployment → type "Web app",
 * Execute as "Me", Who has access "Anyone" → Deploy → copy the Web app URL
 * (ends in /exec) into Vercel as SIGNUP_SHEET_URL. Full steps: README.md.
 *
 * @OnlyCurrentDoc limits this script to this one spreadsheet.
 */

var SHEET_NAME = "Signups";
var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var SOURCE_RE = /^[a-z0-9-]{1,32}$/;

function doPost(e) {
  var data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return reply({ ok: false, error: "invalid_json" });
  }

  var email = String(data.email || "").trim().toLowerCase();
  var source = String(data.source || "");
  if (email.length > 254 || !EMAIL_RE.test(email)) {
    return reply({ ok: false, error: "invalid_email" });
  }
  if (!SOURCE_RE.test(source)) source = "website";

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = getSheet();
    var existing = sheet
      .getRange("B:B")
      .createTextFinder(email)
      .matchEntireCell(true)
      .findNext();
    if (existing) return reply({ ok: true, duplicate: true });

    // A leading apostrophe stops Sheets treating text such as "=..." or "+..."
    // as a formula. It is hidden in the cell and not part of the value.
    var safeEmail = /^[=+\-@]/.test(email) ? "'" + email : email;
    sheet.appendRow([new Date(), safeEmail, source]);
    return reply({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

/** Open the web-app URL in a browser to check the deployment is reachable. */
function doGet() {
  return reply({ ok: true, service: "superic-signups" });
}

function getSheet() {
  var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = spreadsheet.getSheetByName(SHEET_NAME) || spreadsheet.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Signed up", "Email", "Form"]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function reply(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
