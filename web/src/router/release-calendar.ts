// 发布日历页路由。/calendar 与旧活动页冲突，改用 /release-calendar，旧路径 301 兜底。
export const RELEASE_CALENDAR_PATH = "/release-calendar";

export const legacyRedirects: Record<string, string> = {
  "/calendar": RELEASE_CALENDAR_PATH,
  "/promo": "/activity-center",
};

export default {
  path: RELEASE_CALENDAR_PATH,
  name: "release-calendar",
  component: () => import("../pages/ReleaseCalendar"),
};
