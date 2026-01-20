/**
 * Google Apps Script サンプルコード
 * スプレッドシートにメニューを追加し、サンプル処理を実行します。
 */

/**
 * スプレッドシート起動時にカスタムメニューを追加します。
 */
function onOpen() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu('GASサンプル')
    .addItem('サンプルを実行', 'runSample')
    .addItem('スプレッドシート情報を表示', 'showSpreadsheetInfo')
    .addToUi();
}

/**
 * サンプル処理: 現在時刻とメッセージをシートに書き込みます。
 */
function runSample() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const now = Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyy/MM/dd HH:mm:ss');
  sheet.appendRow([now, 'GASサンプルが実行されました']);
}

/**
 * スプレッドシートIDをダイアログで表示します。
 */
function showSpreadsheetInfo() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  SpreadsheetApp.getUi().alert('スプレッドシート情報', `ID: ${ss.getId()}`, SpreadsheetApp.getUi().ButtonSet.OK);
}

/**
 * Webアプリ用のサンプルエンドポイント。
 */
function doGet() {
  return ContentService
    .createTextOutput('Hello from Google Apps Script!')
    .setMimeType(ContentService.MimeType.TEXT);
}
