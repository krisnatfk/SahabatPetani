"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/hooks/use-toast"
import { Edit, MapPin, Plus, Save, Trash2 } from "lucide-react"

type Farm = {
  id: string
  name: string
  location: string
  area: string
  areaUnit: "ha" | "m2"
  soilType: string
  waterSource: string
  irrigationSystem: string
  activeCrop: string
  plantingDate: string
  notes: string
}

const emptyFarm: Farm = {
  id: "",
  name: "",
  location: "",
  area: "",
  areaUnit: "ha",
  soilType: "",
  waterSource: "",
  irrigationSystem: "",
  activeCrop: "",
  plantingDate: "",
  notes: "",
}

export default function FarmsPage() {
  const [farms, setFarms] = useState<Farm[]>([])
  const [form, setForm] = useState<Farm>(emptyFarm)
  const [isEditing, setIsEditing] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem("farms")
    if (saved) setFarms(JSON.parse(saved))
  }, [])

  const saveFarms = (items: Farm[]) => {
    setFarms(items)
    localStorage.setItem("farms", JSON.stringify(items))
  }

  const updateForm = (field: keyof Farm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const resetForm = () => {
    setForm(emptyFarm)
    setIsEditing(false)
  }

  const submitFarm = () => {
    if (!form.name || !form.location || !form.area) {
      toast({ title: "Data belum lengkap", description: "Nama lahan, lokasi, dan luas wajib diisi.", variant: "destructive" })
      return
    }

    if (isEditing) {
      saveFarms(farms.map((farm) => (farm.id === form.id ? form : farm)))
      toast({ title: "Lahan diperbarui" })
    } else {
      const newFarm = { ...form, id: crypto.randomUUID() }
      saveFarms([newFarm, ...farms])
      toast({ title: "Lahan ditambahkan" })
    }
    resetForm()
  }

  const editFarm = (farm: Farm) => {
    setForm(farm)
    setIsEditing(true)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const deleteFarm = (id: string) => {
    saveFarms(farms.filter((farm) => farm.id !== id))
    toast({ title: "Lahan dihapus" })
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Data Lahan</h1>
        <p className="mt-2 text-gray-600">Kelola lahan pertanian Anda tanpa database, tersimpan di browser.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {isEditing ? <Edit className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
            {isEditing ? "Edit Lahan" : "Tambah Lahan"}
          </CardTitle>
          <CardDescription>Masukkan informasi lahan untuk digunakan pada fitur AI dan kalender.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Nama Lahan</Label>
              <Input value={form.name} onChange={(e) => updateForm("name", e.target.value)} placeholder="Lahan Utama" />
            </div>
            <div className="space-y-2">
              <Label>Lokasi</Label>
              <Input value={form.location} onChange={(e) => updateForm("location", e.target.value)} placeholder="Desa / Kecamatan" />
            </div>
            <div className="space-y-2">
              <Label>Luas</Label>
              <Input type="number" value={form.area} onChange={(e) => updateForm("area", e.target.value)} placeholder="1.5" />
            </div>
            <div className="space-y-2">
              <Label>Satuan</Label>
              <Select value={form.areaUnit} onValueChange={(v) => updateForm("areaUnit", v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="ha">Hektare</SelectItem>
                  <SelectItem value="m2">Meter Persegi</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Jenis Tanah</Label>
              <Input value={form.soilType} onChange={(e) => updateForm("soilType", e.target.value)} placeholder="Lempung, berpasir, humus" />
            </div>
            <div className="space-y-2">
              <Label>Sumber Air</Label>
              <Input value={form.waterSource} onChange={(e) => updateForm("waterSource", e.target.value)} placeholder="Sumur, sungai, irigasi" />
            </div>
            <div className="space-y-2">
              <Label>Sistem Irigasi</Label>
              <Input value={form.irrigationSystem} onChange={(e) => updateForm("irrigationSystem", e.target.value)} placeholder="Tetes, sprinkler, manual" />
            </div>
            <div className="space-y-2">
              <Label>Tanaman Aktif</Label>
              <Input value={form.activeCrop} onChange={(e) => updateForm("activeCrop", e.target.value)} placeholder="Padi" />
            </div>
            <div className="space-y-2">
              <Label>Tanggal Tanam</Label>
              <Input type="date" value={form.plantingDate} onChange={(e) => updateForm("plantingDate", e.target.value)} />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Catatan Kondisi Lahan</Label>
            <Textarea value={form.notes} onChange={(e) => updateForm("notes", e.target.value)} placeholder="Catatan drainase, kondisi tanah, riwayat hama, dll." />
          </div>
          <div className="flex gap-3">
            <Button onClick={submitFarm}>
              <Save className="mr-2 h-4 w-4" />
              {isEditing ? "Simpan Perubahan" : "Tambah Lahan"}
            </Button>
            {isEditing && <Button variant="outline" onClick={resetForm}>Batal</Button>}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {farms.length === 0 ? (
          <Card className="border-dashed md:col-span-2 xl:col-span-3">
            <CardContent className="p-12 text-center">
              <MapPin className="mx-auto h-12 w-12 text-gray-300" />
              <p className="mt-3 text-gray-600">Belum ada data lahan. Tambahkan lahan pertama Anda.</p>
            </CardContent>
          </Card>
        ) : (
          farms.map((farm) => (
            <Card key={farm.id}>
              <CardHeader>
                <CardTitle>{farm.name}</CardTitle>
                <CardDescription>{farm.location}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <p><span className="text-gray-500">Luas:</span> {farm.area} {farm.areaUnit}</p>
                  <p><span className="text-gray-500">Tanah:</span> {farm.soilType || "-"}</p>
                  <p><span className="text-gray-500">Air:</span> {farm.waterSource || "-"}</p>
                  <p><span className="text-gray-500">Tanaman:</span> {farm.activeCrop || "-"}</p>
                </div>
                {farm.notes && <p className="rounded bg-gray-50 p-3 text-sm text-gray-600">{farm.notes}</p>}
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => editFarm(farm)}>
                    <Edit className="mr-2 h-4 w-4" /> Edit
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => deleteFarm(farm.id)}>
                    <Trash2 className="mr-2 h-4 w-4 text-red-600" /> Hapus
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
