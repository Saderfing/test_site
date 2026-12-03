/**
 * Optional receiver for the study data (Google Apps Script).
 * Each POST contains one session record as JSON. The record is stored in the "records"
 * sheet (one row per send, the latest send of a record is the most complete), and its
 * trials are rewritten in the "trials" sheet.
 * Deploy as a web app: Execute as "Me", access "Anyone". Paste the URL in config.js (remoteEndpoint).
 */
function doPost(e) {
  var rec = JSON.parse(e.postData.contents);
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  var recSheet = ss.getSheetByName("records") || ss.insertSheet("records");
  if (recSheet.getLastRow() === 0) recSheet.appendRow(["receivedAt", "recordId", "participantId", "session", "conditionId", "completed", "json"]);
  recSheet.appendRow([new Date(), rec.recordId, rec.participantId, rec.session, rec.conditionId, rec.completed, JSON.stringify(rec)]);

  var trialSheet = ss.getSheetByName("trials") || ss.insertSheet("trials");
  var cols = ["recordId", "participantId", "session", "conditionId", "phase", "index", "objectId", "placeId", "correctRobot", "displayShown", "choice", "correct", "rtMs", "responseMethod", "cameraInteractions", "startedAt"];
  if (trialSheet.getLastRow() === 0) trialSheet.appendRow(cols);
  // Remove previous rows of this record, then write its trials again.
  var values = trialSheet.getDataRange().getValues();
  for (var i = values.length - 1; i >= 1; i--) if (values[i][0] === rec.recordId) trialSheet.deleteRow(i + 1);
  (rec.trials || []).forEach(function (t) {
    trialSheet.appendRow(cols.map(function (c) {
      if (c === "recordId" || c === "participantId" || c === "session" || c === "conditionId") return rec[c];
      return t[c];
    }));
  });
  return ContentService.createTextOutput("ok");
}
