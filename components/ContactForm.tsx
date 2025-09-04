"use client";

import { useForm } from "react-hook-form";

type Props = {
  defaultValues?: any;
  onSubmit: (data: any) => void;
};

export default function ContactForm({ defaultValues, onSubmit }: Props) {
  const { register, handleSubmit } = useForm({ defaultValues });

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

      <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">
        Simpan
      </button>
    </form>
  );
}
