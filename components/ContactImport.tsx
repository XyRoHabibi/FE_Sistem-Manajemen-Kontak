"use client";

"use client";

import { useState } from "react";
import { importContacts } from "@/lib/api";

export default function ContactImport() {
  const [file, setFile] = useState<File | null>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return;

    // If CSV, send as file to backend which supports Excel import via maatwebsite/excel
    await importContacts(file);
    alert("Contacts imported!");
  };

  return (
    <div className="p-4 border rounded-lg">
      <input type="file" accept=".csv,.xlsx" onChange={handleFile} />
      <button
        onClick={handleUpload}
        className="ml-2 bg-blue-600 text-white px-4 py-2 rounded"
      >
        Import
      </button>
    </div>
  );
}
