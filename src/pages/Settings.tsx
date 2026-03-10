import { useState } from "react";
import { toast } from "sonner";

interface SettingsSection {
  title: string;
  fields: { label: string; value: string; type?: string; placeholder?: string }[];
}

const initialSections: SettingsSection[] = [
  {
    title: "SMTP Provider",
    fields: [
      { label: "Host", value: "smtp.sendgrid.net", placeholder: "smtp.example.com" },
      { label: "Port", value: "587", placeholder: "587" },
      { label: "Username", value: "apikey", placeholder: "username" },
      { label: "Password", value: "", type: "password", placeholder: "••••••••" },
    ],
  },
  {
    title: "SMS Provider",
    fields: [
      { label: "Provider", value: "Twilio", placeholder: "Twilio" },
      { label: "Account SID", value: "AC••••••••••••", placeholder: "AC..." },
      { label: "Auth Token", value: "", type: "password", placeholder: "••••••••" },
      { label: "From Number", value: "+1234567890", placeholder: "+1..." },
    ],
  },
  {
    title: "Rate Limits",
    fields: [
      { label: "Max per second", value: "100", placeholder: "100" },
      { label: "Max per minute", value: "5000", placeholder: "5000" },
      { label: "Burst size", value: "200", placeholder: "200" },
    ],
  },
  {
    title: "Retry Policy",
    fields: [
      { label: "Max retries", value: "5", placeholder: "5" },
      { label: "Base delay (ms)", value: "1000", placeholder: "1000" },
      { label: "Max delay (ms)", value: "60000", placeholder: "60000" },
      { label: "Backoff multiplier", value: "2", placeholder: "2" },
    ],
  },
];

export default function Settings() {
  const [sections] = useState(initialSections);

  return (
    <div className="p-6 max-w-2xl space-y-8">
      <h1 className="font-display text-2xl font-semibold tracking-tight">Settings</h1>

      {sections.map((section) => (
        <div key={section.title} className="space-y-4">
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{section.title}</h2>
          <div className="border border-border rounded-md p-5 bg-card space-y-4">
            {section.fields.map((field) => (
              <div key={field.label} className="flex items-center gap-4">
                <label className="text-sm text-muted-foreground w-36 flex-shrink-0">{field.label}</label>
                <input
                  type={field.type || "text"}
                  defaultValue={field.value}
                  placeholder={field.placeholder}
                  className="flex-1 h-9 px-3 text-sm bg-background border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-ring font-mono"
                />
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="space-y-4">
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">API Keys</h2>
        <div className="border border-border rounded-md p-5 bg-card space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-foreground">Production</p>
              <p className="font-mono text-xs text-muted-foreground">ntf_live_••••••••••••••••</p>
            </div>
            <button className="ghost-button text-xs" onClick={() => toast.info("Key copied to clipboard")}>Copy</button>
          </div>
          <div className="border-t border-border" />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-foreground">Development</p>
              <p className="font-mono text-xs text-muted-foreground">ntf_test_••••••••••••••••</p>
            </div>
            <button className="ghost-button text-xs" onClick={() => toast.info("Key copied to clipboard")}>Copy</button>
          </div>
        </div>
      </div>

      <button className="ghost-button" onClick={() => toast.success("Settings saved")}>
        Save Changes
      </button>
    </div>
  );
}
