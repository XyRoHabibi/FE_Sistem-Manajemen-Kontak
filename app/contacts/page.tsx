"use client";

import { useEffect, useState, useCallback } from "react";
import { getContacts, deleteContact, exportContacts, importContacts } from "@/lib/api";
import { saveAs } from "file-saver";
import type { Contact } from "@/types/models";

export default function ContactsPage() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [search, setSearch] = useState("");

  const loadContacts = useCallback(async () => {
    const res = await getContacts(search);
    setContacts(res.data);
  }, [search]);

  useEffect(() => {
    loadContacts();
  }, [loadContacts]);

  const handleExport = async () => {
    const res = await exportContacts();
    saveAs(new Blob([res.data]), "contacts.xlsx");
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      await importContacts(e.target.files[0]);
      loadContacts();
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari kontak..."
          className="p-2 border rounded w-1/3"
        />
        <div className="flex gap-2">
          <button onClick={handleExport} className="px-4 py-2 bg-green-600 text-white rounded">
            Export
          </button>
          <input type="file" onChange={handleImport} className="px-2 py-1 border rounded" />
        </div>
      </div>

      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Nama</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Telepon</th>
            <th className="border p-2">Grup</th>
            <th className="border p-2">Aksi</th>
          </tr>
        </thead>
        <tbody>
      {contacts.map((c) => (
        <tr key={c.id ?? Math.random()}>
              <td className="border p-2">{c.name}</td>
              <td className="border p-2">{c.email}</td>
              <td className="border p-2">{c.phone}</td>
              <td className="border p-2">{c.group ? c.group.name : '-'}</td>
              <td className="border p-2 flex gap-2">
                <a href={`/contacts/${c.id}/edit`} className="px-2 py-1 bg-blue-500 text-white rounded">Edit</a>
                <button
                  onClick={async () => {
                    if (!c.id) return;
                    await deleteContact(c.id);
                    loadContacts();
                  }}
                  className="px-2 py-1 bg-red-500 text-white rounded"
                >
                  Hapus
                </button>
                <a href={`mailto:${c.email}`} className="px-2 py-1 bg-purple-500 text-white rounded">
                  Email
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
