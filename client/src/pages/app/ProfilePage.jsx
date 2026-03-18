import React from "react";
import { useAuth } from "../../context/AuthContext.jsx";
import { Avatar } from "../../components/Avatar.jsx";

export default function ProfilePage() {
  const { user } = useAuth();

  return (
    <div className="h-full p-6">
      <div className="max-w-3xl">
        <h1 className="text-xl font-semibold tracking-tight">Profile</h1>
        <p className="mt-1 text-sm text-slate-400">
          Your public identity in Chatty.
        </p>

        <div className="mt-6 rounded-3xl border border-slate-800 bg-slate-900/30 p-6">
          <div className="flex items-center gap-4">
            <Avatar src={user?.avatar} name={user?.name} size={64} />
            <div>
              <div className="text-lg font-semibold">{user?.name}</div>
              <div className="text-sm text-slate-400">{user?.email}</div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
            <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4">
              <div className="text-xs text-slate-500">Status</div>
              <div className="mt-1 font-medium">{user?.status || "offline"}</div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/30 p-4">
              <div className="text-xs text-slate-500">Last seen</div>
              <div className="mt-1 font-medium">
                {user?.lastSeen ? new Date(user.lastSeen).toLocaleString() : "Now"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

