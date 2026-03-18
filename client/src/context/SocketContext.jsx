import React from "react";
import { io } from "socket.io-client";

const SocketContext = React.createContext(null);

const SOCKET_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export function SocketProvider({ token, children }) {
  const [socket, setSocket] = React.useState(null);

  React.useEffect(() => {
    if (!token) {
      if (socket) socket.disconnect();
      setSocket(null);
      return;
    }

    const s = io(SOCKET_URL, {
      transports: ["websocket"],
      auth: { token },
      withCredentials: true,
    });

    setSocket(s);
    return () => {
      s.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  return <SocketContext.Provider value={socket}>{children}</SocketContext.Provider>;
}

export function useSocket() {
  return React.useContext(SocketContext);
}

