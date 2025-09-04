"use client";

import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, PlusCircle, Upload, Mail } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          📇 Sistem Manajemen Kontak
        </h1>
        <p className="text-gray-600">
          Kelola kontak Anda dengan mudah — tambah, edit, cari, import/export,
          dan kirim email langsung dari sistem.
        </p>
      </header>

      {/* Statistik Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium">Total Kontak</CardTitle>
            <Users className="h-5 w-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">120</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium">Grup Kontak</CardTitle>
            <Users className="h-5 w-5 text-green-600" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">8</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium">Email Terkirim</CardTitle>
            <Mail className="h-5 w-5 text-purple-600" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">35</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium">Kontak Baru</CardTitle>
            <PlusCircle className="h-5 w-5 text-red-600" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">5</p>
          </CardContent>
        </Card>
      </div>

      {/* Aksi */}
      <div className="flex flex-wrap gap-4 justify-center">
        <Link href="/contacts">
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Users className="mr-2 h-5 w-5" /> Lihat Kontak
          </Button>
        </Link>
        <Link href="/contacts/new">
          <Button className="bg-green-600 hover:bg-green-700">
            <PlusCircle className="mr-2 h-5 w-5" /> Tambah Kontak
          </Button>
        </Link>
        <Button className="bg-orange-600 hover:bg-orange-700">
          <Upload className="mr-2 h-5 w-5" /> Import Kontak
        </Button>
        <Button className="bg-purple-600 hover:bg-purple-700">
          <Mail className="mr-2 h-5 w-5" /> Kirim Email
        </Button>
      </div>
    </div>
  );
}
