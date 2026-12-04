package v1

// 导出任务幂等：v1.3 之前只有 template 类型生成幂等键，custom 不生成，
// 导致同参数连点各自建任务并独立计费（工单 #7841、#7856、#7873）。
// 本改动对 custom 也生成幂等键，窗口 60 秒。

const (
	idempotencyWindowSeconds = 60
	ErrExportTaskDuplicated  = "EXPORT_TASK_DUPLICATED"
)

func idempotencyKey(userID string, exportType string, paramsDigest string) string {
	return userID + ":" + exportType + ":" + paramsDigest
}

// CheckDuplicate 命中窗口内同键任务时返回已有任务 ID 与 true。
func CheckDuplicate(store TaskStore, userID, exportType, paramsDigest string) (string, bool) {
	key := idempotencyKey(userID, exportType, paramsDigest)
	if taskID, ok := store.LookupWithin(key, idempotencyWindowSeconds); ok {
		return taskID, true
	}
	return "", false
}
