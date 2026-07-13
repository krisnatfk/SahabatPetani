"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "@/hooks/use-toast"
import { User, Save, MapPin } from "lucide-react"

export default function ProfilePage() {
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    phone: "",
    province: "",
    city: "",
    district: "",
    farmerGroup: "",
    userType: "",
    experienceYears: "",
  })

  useEffect(() => {
    // Load from localStorage
    const saved = localStorage.getItem("userProfile")
    if (saved) {
      setProfileData(JSON.parse(saved))
    }
  }, [])

  const handleChange = (field: string, value: string) => {
    setProfileData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSave = () => {
    localStorage.setItem("userProfile", JSON.stringify(profileData))
    toast({
      title: "Profil Tersimpan",
      description: "Data profil Anda telah berhasil disimpan.",
    })
  }

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Profil Saya</h1>
        <p className="mt-2 text-gray-600">
          Kelola informasi profil dan preferensi akun Anda
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-full bg-green-100">
              <User className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <CardTitle>Informasi Pribadi</CardTitle>
              <CardDescription>Data diri dan kontak Anda</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Nama Lengkap</Label>
              <Input
                id="name"
                value={profileData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="Masukkan nama lengkap"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={profileData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="contoh@email.com"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Nomor Telepon</Label>
              <Input
                id="phone"
                value={profileData.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                placeholder="08123456789"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="experienceYears">Pengalaman Bertani (tahun)</Label>
              <Input
                id="experienceYears"
                type="number"
                value={profileData.experienceYears}
                onChange={(e) => handleChange("experienceYears", e.target.value)}
                placeholder="5"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-full bg-blue-100">
              <MapPin className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <CardTitle>Lokasi</CardTitle>
              <CardDescription>Informasi lokasi tempat tinggal Anda</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="province">Provinsi</Label>
              <Input
                id="province"
                value={profileData.province}
                onChange={(e) => handleChange("province", e.target.value)}
                placeholder="Jawa Barat"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="city">Kota/Kabupaten</Label>
              <Input
                id="city"
                value={profileData.city}
                onChange={(e) => handleChange("city", e.target.value)}
                placeholder="Bandung"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="district">Kecamatan</Label>
              <Input
                id="district"
                value={profileData.district}
                onChange={(e) => handleChange("district", e.target.value)}
                placeholder="Cibiru"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Informasi Petani</CardTitle>
          <CardDescription>Data terkait aktivitas pertanian Anda</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="farmerGroup">Kelompok Tani</Label>
              <Input
                id="farmerGroup"
                value={profileData.farmerGroup}
                onChange={(e) => handleChange("farmerGroup", e.target.value)}
                placeholder="Nama kelompok tani (opsional)"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="userType">Jenis Pengguna</Label>
              <Select
                value={profileData.userType}
                onValueChange={(value) => handleChange("userType", value)}
              >
                <SelectTrigger id="userType">
                  <SelectValue placeholder="Pilih jenis pengguna" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="beginner">Petani Pemula</SelectItem>
                  <SelectItem value="experienced">Petani Berpengalaman</SelectItem>
                  <SelectItem value="group">Kelompok Tani</SelectItem>
                  <SelectItem value="extension">Penyuluh Pertanian</SelectItem>
                  <SelectItem value="student">Mahasiswa Pertanian</SelectItem>
                  <SelectItem value="business">Pelaku Usaha Pertanian</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-4">
        <Button onClick={handleSave} size="lg" className="min-w-[150px]">
          <Save className="mr-2 h-5 w-5" />
          Simpan Profil
        </Button>
      </div>
    </div>
  )
}
