import React from "react";
import { useTheme } from "../../context/ThemeContext.jsx";
import { Button } from "../../components/Button.jsx";
import { usePrefs } from "../../context/PrefsContext.jsx";
import toast from "react-hot-toast";

export default function SettingsPage() {
  const { theme, toggle } = useTheme();
  const { sound, setSound, notifications, setNotifications } = usePrefs();

  async function requestNotifications() {
    if (!("Notification" in window)) {
      toast.error("Browser notifications are not supported");
      return;
    }
    const perm = await Notification.requestPermission();
    if (perm !== "granted") {
      toast.error("Notification permission not granted");
      setNotifications(false);
      return;
    }
    setNotifications(true);
    toast.success("Notifications enabled");
  }

  return (
    <div className="h-full p-6">
      <div className="max-w-3xl">
        <h1 className="text-xl font-semibold tracking-tight">Settings</h1>
        <p className="mt-1 text-sm text-slate-400">
          Preferences for your Chatty experience.
        </p>

        <div className="mt-6 rounded-3xl border border-slate-800 bg-slate-900/30 p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Theme</div>
              <div className="text-sm text-slate-400 mt-1">
                Toggle light/dark mode.
              </div>
            </div>
            <Button variant="secondary" onClick={toggle}>
              {theme === "dark" ? "Switch to light" : "Switch to dark"}
            </Button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Sound alerts</div>
              <div className="text-sm text-slate-400 mt-1">
                Play a subtle sound on new messages.
              </div>
            </div>
            <Button
              variant={sound ? "primary" : "secondary"}
              onClick={() => setSound((v) => !v)}
            >
              {sound ? "On" : "Off"}
            </Button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Browser notifications</div>
              <div className="text-sm text-slate-400 mt-1">
                Show desktop notifications when a new message arrives.
              </div>
            </div>
            <Button
              variant={notifications ? "primary" : "secondary"}
              onClick={() => {
                if (notifications) {
                  setNotifications(false);
                  toast.success("Notifications disabled");
                } else {
                  requestNotifications().catch(() => {});
                }
              }}
            >
              {notifications ? "Enabled" : "Enable"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

