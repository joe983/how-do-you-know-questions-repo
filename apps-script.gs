// Google Apps Script - paste into a script attached to your Google Sheet.
// Receives each child's answers from the questionnaire page and adds one row per question.
// Columns: when, phase, class, code, question, label, choice, how, why, why unsure

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Answers');
  if (!sheet) {
    sheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet('Answers');
    sheet.appendRow(['when', 'phase', 'class', 'code', 'question', 'label', 'choice', 'how do you know', 'why is that', 'why unsure']);
  }
  var rows = JSON.parse(e.postData.contents);
  if (!Array.isArray(rows)) rows = [rows];
  rows.forEach(function (r) {
    sheet.appendRow([r.when, r.phase, r.cls, r.code, r.qid, r.label, r.choice, r.how, r.why, r.whyUnsure]);
  });
  return ContentService.createTextOutput('ok');
}
