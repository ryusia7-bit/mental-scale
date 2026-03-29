function onOpen(e) {
  addMentalScaleMenu_();

  try {
    ensureScaleScreeningWorkspaceSchema_();
  } catch (error) {
    console.error("척도 연구 워크스페이스 자동 갱신 실패:", error);
  }
}

function onInstall(e) {
  onOpen(e);
}

function onEdit(e) {
  try {
    if (handleScaleDashboardEdit_(e)) {
      return;
    }
  } catch (error) {
    console.error("척도 대시보드 자동 갱신 실패:", error);
  }
}

function onSelectionChange(e) {
  try {
    if (handleScaleDashboardSelectionChange_(e)) {
      return;
    }
  } catch (error) {
    console.error("척도 대시보드 선택 처리 실패:", error);
  }
}

function addMentalScaleMenu_() {
  let ui;

  try {
    ui = SpreadsheetApp.getUi();
  } catch (error) {
    return;
  }

  ui.createMenu("멘탈 스케일")
    .addItem("연동 상태 보기", "showScaleScreeningSyncStatus")
    .addItem("대시보드 새로고침", "refreshScaleScreeningWorkspace")
    .addItem("대시보드 다시 만들기", "buildDashboard")
    .addSeparator()
    .addSubMenu(
      ui.createMenu("시트 설정")
        .addItem("연구 시트 준비", "setupScaleScreeningSyncSheets")
        .addItem("현재 시트를 연구 DB로 지정", "setScaleScreeningTargetToCurrentSpreadsheet")
        .addItem("동기화 토큰 저장", "promptScaleScreeningSyncToken")
    )
    .addToUi();
}
