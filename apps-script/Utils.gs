function getSpreadsheet_() {
  try {
    const active = SpreadsheetApp.getActiveSpreadsheet();
    if (active) {
      return active;
    }
  } catch (error) {
    // Standalone web app execution may not have an active spreadsheet.
  }

  return getScaleScreeningTargetSpreadsheet_();
}

function ensureSheetSize_(sheet, minRows, minColumns) {
  const targetRows = Math.max(minRows || 1, 1);
  const targetColumns = Math.max(minColumns || 1, 1);

  if (sheet.getMaxRows() < targetRows) {
    sheet.insertRowsAfter(sheet.getMaxRows(), targetRows - sheet.getMaxRows());
  }
  if (sheet.getMaxColumns() < targetColumns) {
    sheet.insertColumnsAfter(sheet.getMaxColumns(), targetColumns - sheet.getMaxColumns());
  }
}

function showToast_(message, title, timeoutSeconds) {
  try {
    getSpreadsheet_().toast(message, title || "멘탈 스케일", timeoutSeconds || 5);
  } catch (error) {
    console.log((title ? title + ": " : "") + message);
  }
}

function normalizeText_(value) {
  if (value === null || value === undefined) {
    return "";
  }
  return String(value).trim();
}

function styleHeaderRow_(sheet, rowNumber, columnCount) {
  sheet.getRange(rowNumber, 1, 1, columnCount)
    .setFontWeight("bold")
    .setBackground("#d9ead3")
    .setHorizontalAlignment("center");
}
