"use client";

import { useEffect, useState } from "react";
import { getContact, updateContact } from "@/lib/api";
import { useParams, useRouter } from "next/navigation";
import ContactForm from "@/components/ContactForm";

export default function EditContactPage() {
  const { id } = useParams();
  const router = useRouter();
  const [contact, setContact] = useState<any>(null);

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
          await updateContact(Number(id), data);
          router.push("/contacts");
        }}
      />
    </div>
  );
}
