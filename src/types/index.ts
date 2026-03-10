// ─── Notification ───────────────────────────────────────────────
export type NotificationChannel = "EMAIL" | "SMS" | "PUSH" | "WS";
export type NotificationStatus = "sent" | "pending" | "failed";

export interface Notification {
  id: string;
  channel: NotificationChannel;
  status: NotificationStatus;
  title: string;
  retryCount: number;
  createdAt: string;
  recipient: string;
}

export interface SendNotificationPayload {
  title: string;
  content: string;
  channel: NotificationChannel;
  recipients: string[];
  priority: "low" | "normal" | "high" | "critical";
  scheduledAt?: string;
}

// ─── Queue ──────────────────────────────────────────────────────
export interface QueueMessage {
  id: string;
  channel: NotificationChannel;
  timestamp: string;
  retries: number;
  payload: string;
}

// ─── Logs ───────────────────────────────────────────────────────
export type LogLevel = "info" | "warn" | "error";

export interface LogEntry {
  id: string;
  level: LogLevel;
  message: string;
  timestamp: string;
  source: string;
}

// ─── Template ───────────────────────────────────────────────────
export interface Template {
  id: string;
  name: string;
  channel: NotificationChannel;
  subject: string;
  body: string;
  updatedAt: string;
}

// ─── Dashboard ──────────────────────────────────────────────────
export interface DashboardMetrics {
  sentToday: number;
  successRate: number;
  failed: number;
  queueSize: number;
  workers: { active: number; total: number };
}

export interface ChartDataPoint {
  hour: string;
  sent: number;
  failed: number;
}

// ─── Settings ───────────────────────────────────────────────────
export interface SettingsField {
  label: string;
  value: string;
  type?: string;
  placeholder?: string;
}

export interface SettingsSection {
  title: string;
  fields: SettingsField[];
}

export interface SettingsPayload {
  sections: SettingsSection[];
}

// ─── Generic ────────────────────────────────────────────────────
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}
