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

export interface QueueMessage {
  id: string;
  channel: NotificationChannel;
  timestamp: string;
  retries: number;
  payload: string;
}

export interface LogEntry {
  id: string;
  level: "info" | "warn" | "error";
  message: string;
  timestamp: string;
  source: string;
}

export interface Template {
  id: string;
  name: string;
  channel: NotificationChannel;
  subject: string;
  body: string;
  updatedAt: string;
}

const channels: NotificationChannel[] = ["EMAIL", "SMS", "PUSH", "WS"];
const statuses: NotificationStatus[] = ["sent", "sent", "sent", "sent", "pending", "failed"];
const sources = ["worker-01", "worker-02", "scheduler", "api-gateway", "queue-processor"];

function randomId() {
  return "ntf_" + Math.random().toString(36).substring(2, 10);
}

function randomDate(daysBack = 7) {
  const d = new Date();
  d.setHours(d.getHours() - Math.random() * daysBack * 24);
  return d.toISOString();
}

export function generateNotifications(count = 50): Notification[] {
  return Array.from({ length: count }, (_, i) => ({
    id: randomId(),
    channel: channels[Math.floor(Math.random() * channels.length)],
    status: statuses[Math.floor(Math.random() * statuses.length)],
    title: `Notification ${i + 1}`,
    retryCount: Math.floor(Math.random() * 4),
    createdAt: randomDate(),
    recipient: `user${Math.floor(Math.random() * 1000)}@example.com`,
  }));
}

export function generateQueueMessages(count = 12): QueueMessage[] {
  return Array.from({ length: count }, () => ({
    id: "msg_" + Math.random().toString(36).substring(2, 10),
    channel: channels[Math.floor(Math.random() * channels.length)],
    timestamp: randomDate(1),
    retries: Math.floor(Math.random() * 5),
    payload: JSON.stringify({ userId: Math.floor(Math.random() * 10000), event: "purchase_complete" }),
  }));
}

export function generateLogs(count = 40): LogEntry[] {
  const levels: LogEntry["level"][] = ["info", "info", "info", "warn", "error"];
  const messages = [
    "Notification delivered successfully",
    "Retrying failed delivery attempt",
    "Worker health check passed",
    "Rate limit threshold approaching",
    "SMTP connection timeout after 30s",
    "Queue consumer started",
    "Dead letter queue message processed",
    "WebSocket connection established",
    "Push notification token expired",
    "Batch processing completed: 250 messages",
  ];
  return Array.from({ length: count }, () => ({
    id: "log_" + Math.random().toString(36).substring(2, 10),
    level: levels[Math.floor(Math.random() * levels.length)],
    message: messages[Math.floor(Math.random() * messages.length)],
    timestamp: randomDate(2),
    source: sources[Math.floor(Math.random() * sources.length)],
  }));
}

export function generateTemplates(): Template[] {
  return [
    { id: "tpl_1", name: "Welcome Email", channel: "EMAIL", subject: "Welcome to {{app_name}}", body: "Hi {{name}}, welcome aboard!", updatedAt: randomDate(30) },
    { id: "tpl_2", name: "OTP SMS", channel: "SMS", subject: "", body: "Your code is {{code}}. Expires in 5 min.", updatedAt: randomDate(30) },
    { id: "tpl_3", name: "Order Shipped", channel: "PUSH", subject: "Your order is on the way", body: "Order #{{order_id}} has shipped.", updatedAt: randomDate(30) },
    { id: "tpl_4", name: "Password Reset", channel: "EMAIL", subject: "Reset your password", body: "Click here to reset: {{link}}", updatedAt: randomDate(30) },
    { id: "tpl_5", name: "Payment Received", channel: "EMAIL", subject: "Payment confirmed", body: "We received ${{amount}} for invoice #{{invoice_id}}.", updatedAt: randomDate(30) },
    { id: "tpl_6", name: "New Message Alert", channel: "WS", subject: "", body: '{"type":"new_message","from":"{{sender}}"}', updatedAt: randomDate(30) },
  ];
}

export const dashboardMetrics = {
  sentToday: 3409122,
  successRate: 99.7,
  failed: 1023,
  queueSize: 4521,
  workers: { active: 12, total: 16 },
};

export const chartData = Array.from({ length: 24 }, (_, i) => ({
  hour: `${i.toString().padStart(2, "0")}:00`,
  sent: Math.floor(80000 + Math.random() * 80000),
  failed: Math.floor(200 + Math.random() * 800),
}));
