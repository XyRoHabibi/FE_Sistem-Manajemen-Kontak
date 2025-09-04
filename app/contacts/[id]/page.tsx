"use client";

import { useEffect, useState } from "react";
import { getContact } from "@/lib/api";
import { useParams } from "next/navigation";
import type { Contact } from "@/types/models";

export default function ContactDetailPage() {
  const { id } = useParams();
  const [contact, setContact] = useState<Contact | null>(null);

  useEffect(() => {
    if (!id) return;
    getContact(Number(id)).then((res) => setContact(res.data));
  }, [id]);

  if (!contact) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6">
      <div className="mb-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">{contact.name}</h1>
        <div className="flex gap-2">
          <a href={`/contacts/${contact.id}/edit`} className="px-3 py-1 bg-blue-600 text-white rounded">Edit</a>
          <a href={`mailto:${contact.email}`} className="px-3 py-1 bg-purple-600 text-white rounded">Email</a>
        </div>
      </div>

      <div className="bg-white p-6 rounded shadow">
        <p><strong>Email:</strong> {contact.email}</p>
        <p><strong>Telepon:</strong> {contact.phone}</p>
        <p><strong>Perusahaan:</strong> {contact.company}</p>
        <p><strong>Jabatan:</strong> {contact.position}</p>
        <p><strong>Grup:</strong> {contact.group ? contact.group.name : '-'}</p>
        <div className="mt-4">
          <strong>Catatan:</strong>
          <p className="whitespace-pre-wrap mt-2">{contact.notes}</p>
        </div>
      </div>
    </div>
  );
}
