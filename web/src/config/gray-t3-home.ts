// 首页入口灰度开关。默认关闭，放量节奏见发布检查清单「灰度策略」。
export const GRAY_T3_HOME = "gray_t3_home";

export const grayDefaults = {
  [GRAY_T3_HOME]: false,
};

export function isHomeEntryEnabled(flags: Record<string, boolean>): boolean {
  return flags[GRAY_T3_HOME] ?? grayDefaults[GRAY_T3_HOME];
}
