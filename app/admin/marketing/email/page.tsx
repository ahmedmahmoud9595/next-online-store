"use client";

import { useEffect, useState } from "react";

export default function AdminEmailPage() {
  const [emails, setEmails] = useState<any[]>([]);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [recipients, setRecipients] = useState("all");

  useEffect(() => {
    fetchEmails();
  }, []);

  const fetchEmails = async () => {
    const res = await fetch("/api/admin/marketing/email", {
      credentials: "include",
    });
    const data = await res.json();
    setEmails(Array.isArray(data) ? data : []);
  };

  const sendEmail = async () => {
    const res = await fetch("/api/admin/marketing/email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ subject, message, recipients }),
    });

    if (res.ok) {
      setSubject("");
      setMessage("");
      fetchEmails();
      alert("Mock email sent!");
    }
  };

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Email Marketing (Mock)</h1>

      {/* FORM */}
      <div className="bg-white p-6 rounded-xl border space-y-4">
        <input
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full border p-2 rounded"
        />

        <textarea
          placeholder="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full border p-2 rounded"
        />

        <select
          value={recipients}
          onChange={(e) => setRecipients(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="all">All Users</option>
          <option value="customers">Customers</option>
          <option value="admins">Admins</option>
        </select>

        <button
          onClick={sendEmail}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Send Mock Email
        </button>
      </div>

      {/* HISTORY */}
      <div className="bg-white p-6 rounded-xl border">
        <h2 className="font-bold mb-4">Email History</h2>

        {emails.map((e) => (
          <div key={e._id} className="border-b py-3">
            <p className="font-semibold">{e.subject}</p>
            <p className="text-sm text-gray-500">{e.message}</p>
            <p className="text-xs text-gray-400">Recipients: {e.recipients}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
