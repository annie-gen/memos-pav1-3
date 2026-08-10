// 导出入口样式收口：删掉遗留灰度开关，统一走新样式。
export const EXPORT_ENTRY_VARIANT = "unified";

export function exportEntryClass(): string {
  return "export-entry export-entry--" + EXPORT_ENTRY_VARIANT;
}
