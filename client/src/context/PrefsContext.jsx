import React from "react";

const PrefsContext = React.createContext(null);

function getBool(key, fallback) {
  const v = localStorage.getItem(key);
  if (v === "true") return true;
  if (v === "false") return false;
  return fallback;
}

export function PrefsProvider({ children }) {
  const [sound, setSound] = React.useState(() => getBool("chatty_sound", true));
  const [notifications, setNotifications] = React.useState(() =>
    getBool("chatty_notifications", false)
  );

  React.useEffect(() => {
    localStorage.setItem("chatty_sound", String(sound));
  }, [sound]);

  React.useEffect(() => {
    localStorage.setItem("chatty_notifications", String(notifications));
  }, [notifications]);

  const value = React.useMemo(
    () => ({ sound, setSound, notifications, setNotifications }),
    [sound, notifications]
  );

  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>;
}

export function usePrefs() {
  const ctx = React.useContext(PrefsContext);
  if (!ctx) throw new Error("usePrefs must be used within PrefsProvider");
  return ctx;
}

