"use client";

import { useEffect, useState } from "react";

export default function Toast({ notifications }: { notifications: any[] }) {
  const [visible, setVisible] = useState<any | null>(null);

  useEffect(() => {
    if (notifications.length > 0) {
      setVisible(notifications[0]);

      const timer = setTimeout(() => {
        setVisible(null);
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [notifications]);

  if (!visible) return null;

  return (
    <div className="fixed top-6 right-6 z-50 animate-in slide-in-from-right duration-300">
      <div className="w-80 bg-white/95 backdrop-blur-xl border border-gray-200 shadow-2xl rounded-2xl p-5">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-lg">
            🔔
          </div>

          <div className="flex-1">
            <h3 className="font-bold text-gray-900">{visible.title}</h3>

            <p className="text-sm text-gray-500 mt-1 leading-relaxed">
              {visible.message}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
