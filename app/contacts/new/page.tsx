"use client";

import { useRouter } from "next/navigation";
import { createContact } from "@/lib/api";
import ContactForm from "@/components/ContactForm";

export default function NewContactPage() {
  const router = useRouter();

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Tambah Kontak</h1>
      <ContactForm
        onSubmit={async (data) => {
          await createContact(data);
          router.push("/contacts");
        }}
      />
    </div>
  );
}
