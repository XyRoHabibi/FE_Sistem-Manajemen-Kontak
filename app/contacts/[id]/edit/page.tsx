"use client";

import { useEffect, useState } from "react";
import { getContact, updateContact } from "@/lib/api";
import { useParams, useRouter } from "next/navigation";
import ContactForm from "@/components/ContactForm";
import type { Contact } from "@/types/models";

export default function EditContactPage() {
  const { id } = useParams();
  const router = useRouter();
  const [contact, setContact] = useState<Contact | null>(null);

  useEffect(() => {
    getContact(Number(id)).then((res) => setContact(res.data));
  }, [id]);

  if (!contact) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Edit Kontak</h1>
      <ContactForm
        defaultValues={contact}
        onSubmit={async (data) => {
          if (!id) return;
          await updateContact(Number(id), data as Contact);
          router.push("/contacts");
        }}
      />
    </div>
  );
}
