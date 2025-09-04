"use client";

"use client";

import { useState } from "react";
import { sendEmail } from "@/lib/api";

export default function EmailForm() {
  const [to, setTo] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const onSend = async () => {
    await sendEmail({ to, subject, message });
    alert("Email sent!");
  };

  return (
    <div className="p-4 border rounded-lg flex flex-col gap-2">
      <input
        placeholder="Recipient email"
        value={to}
        onChange={(e) => setTo(e.target.value)}
        className="border p-2 rounded"
      />
      <input
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        className="border p-2 rounded"
      />
      <textarea
        placeholder="Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="border p-2 rounded"
      />
      <button
        onClick={onSend}
        className="bg-purple-600 text-white px-4 py-2 rounded"
      >
        Send Email
      </button>
    </div>
  );
}
