// 导出按钮防重复点击 + 排队提示。异步化后缺少反馈是重复提交的直接诱因。
export function createExportGuard(submit: () => Promise<void>, notify: (msg: string) => void) {
  let pending = false;
  return async function onClick() {
    if (pending) {
      notify("导出任务已在排队中，请稍候");
      return;
    }
    pending = true;
    notify("导出任务已提交，完成后邮件通知");
    try {
      await submit();
    } finally {
      setTimeout(() => { pending = false; }, 3000);
    }
  };
}
