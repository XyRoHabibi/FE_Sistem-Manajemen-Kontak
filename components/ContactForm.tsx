"use client";

"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { getGroups } from "@/lib/api";
import type { Contact, Group } from "@/types/models";

type Props = {
  defaultValues?: Contact;
  onSubmit: (data: Contact) => void;
};

export default function ContactForm({ defaultValues, onSubmit }: Props) {
  const { register, handleSubmit, setValue } = useForm<Contact>({ defaultValues });
  const [groups, setGroups] = useState<Group[]>([]);

  useEffect(() => {
    getGroups().then((res) => setGroups(res.data));
  }, []);

  // When defaultValues change, update form (react-hook-form doesn't auto-update defaultValues after init)
  useEffect(() => {
    if (defaultValues) {
      Object.entries(defaultValues).forEach(([key, value]) => {
        setValue(key as unknown as keyof Contact, value as unknown as Contact[keyof Contact]);
      });
    }
  }, [defaultValues, setValue]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 bg-white p-6 rounded-2xl shadow-md"
    >
      <input {...register("name")} placeholder="Nama" className="w-full p-2 border rounded" />
      <input {...register("email")} type="email" placeholder="Email" className="w-full p-2 border rounded" />
      <input {...register("phone")} placeholder="Telepon" className="w-full p-2 border rounded" />
      <input {...register("company")} placeholder="Perusahaan" className="w-full p-2 border rounded" />
      <input {...register("position")} placeholder="Jabatan" className="w-full p-2 border rounded" />
      <textarea {...register("notes")} placeholder="Catatan" className="w-full p-2 border rounded" />

      <label className="block">
        <span className="text-sm">Grup</span>
        <select {...register("group_id")} className="w-full p-2 border rounded">
          <option value="">-- Tidak ada --</option>
          {groups.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>
      </label>

      <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">
        Simpan
      </button>
    </form>
  );
}
