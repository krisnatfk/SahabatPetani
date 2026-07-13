"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "@/hooks/use-toast"
import { Calculator, DollarSign, Save, TrendingDown, TrendingUp, Download, Trash2 } from "lucide-react"

type Calculation = {
  id: string
  cropName: string
  landArea: number
  costs: {
    seeds: number
    fertilizer: number
    pesticide: number
    labor: number
    rent: number
    equipment: number
    irrigation: number
    transport: number
    packaging: number
    storage: number
    other: number
  }
  revenue: {
    harvestAmount: number
    harvestUnit: string
    pricePerUnit: number
    damaged: number
    personalUse: number
    otherIncome: number
  }
  createdAt: string
}

export default function BusinessCalculatorPage() {
  const [calculations, setCalculations] = useState<Calculation[]>([])
  const [currentCalc, setCurrentCalc] = useState<Calculation>({
    id: "",
    cropName: "",
    landArea: 1,
    costs: {
      seeds: 0,
      fertilizer: 0,
      pesticide: 0,
      labor: 0,
      rent: 0,
      equipment: 0,
      irrigation: 0,
      transport: 0,
      packaging: 0,
      storage: 0,
      other: 0,
    },
    revenue: {
      harvestAmount: 0,
      harvestUnit: "kg",
      pricePerUnit: 0,
      damaged: 0,
      personalUse: 0,
      otherIncome: 0,
    },
    createdAt: "",
  })

  useEffect(() => {
    const saved = localStorage.getItem("businessCalculations")
    if (saved) setCalculations(JSON.parse(saved))
  }, [])

  const saveCalculation = () => {
    if (!currentCalc.cropName || currentCalc.landArea <= 0) {
      toast({ title: "Data belum lengkap", description: "Nama tanaman dan luas lahan wajib diisi.", variant: "destructive" })
      return
    }

    const newCalc = {
      ...currentCalc,
      id: currentCalc.id || crypto.randomUUID(),
      createdAt: currentCalc.createdAt || new Date().toISOString(),
    }

    let updated: Calculation[]
    if (currentCalc.id && calculations.find((c) => c.id === currentCalc.id)) {
      updated = calculations.map((c) => (c.id === currentCalc.id ? newCalc : c))
      toast({ title: "Perhitungan diperbarui" })
    } else {
      updated = [newCalc, ...calculations]
      toast({ title: "Perhitungan disimpan" })
    }

    setCalculations(updated)
    localStorage.setItem("businessCalculations", JSON.stringify(updated))
  }

  const loadCalculation = (calc: Calculation) => {
    setCurrentCalc(calc)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const deleteCalculation = (id: string) => {
    const updated = calculations.filter((c) => c.id !== id)
    setCalculations(updated)
    localStorage.setItem("businessCalculations", JSON.stringify(updated))
    toast({ title: "Perhitungan dihapus" })
  }

  const resetForm = () => {
    setCurrentCalc({
      id: "",
      cropName: "",
      landArea: 1,
      costs: {
        seeds: 0,
        fertilizer: 0,
        pesticide: 0,
        labor: 0,
        rent: 0,
        equipment: 0,
        irrigation: 0,
        transport: 0,
        packaging: 0,
        storage: 0,
        other: 0,
      },
      revenue: {
        harvestAmount: 0,
        harvestUnit: "kg",
        pricePerUnit: 0,
        damaged: 0,
        personalUse: 0,
        otherIncome: 0,
      },
      createdAt: "",
    })
  }

  const updateCost = (field: keyof typeof currentCalc.costs, value: number) => {
    setCurrentCalc((prev) => ({
      ...prev,
      costs: { ...prev.costs, [field]: value },
    }))
  }

  const updateRevenue = (field: keyof typeof currentCalc.revenue, value: number | string) => {
    setCurrentCalc((prev) => ({
      ...prev,
      revenue: { ...prev.revenue, [field]: value },
    }))
  }

  const totalCosts = Object.values(currentCalc.costs).reduce((sum, val) => sum + val, 0)
  const actualHarvest = currentCalc.revenue.harvestAmount - currentCalc.revenue.damaged - currentCalc.revenue.personalUse
  const grossRevenue = actualHarvest * currentCalc.revenue.pricePerUnit + currentCalc.revenue.otherIncome
  const netRevenue = grossRevenue
  const profit = netRevenue - totalCosts
  const margin = totalCosts > 0 ? ((profit / totalCosts) * 100) : 0
  const costPerUnit = actualHarvest > 0 ? totalCosts / actualHarvest : 0
  const breakEven = currentCalc.revenue.pricePerUnit > 0 ? totalCosts / currentCalc.revenue.pricePerUnit : 0
  const roi = totalCosts > 0 ? ((profit / totalCosts) * 100) : 0
  const minPrice = actualHarvest > 0 ? totalCosts / actualHarvest : 0

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(value)
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Kalkulator Keuntungan Usaha Tani</h1>
        <p className="mt-2 text-gray-600">
          Hitung modal, pendapatan, keuntungan, dan analisis usaha pertanian Anda.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Informasi Dasar</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Nama Tanaman</Label>
                <Input
                  placeholder="Padi, Jagung, Cabai"
                  value={currentCalc.cropName}
                  onChange={(e) => setCurrentCalc((prev) => ({ ...prev, cropName: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label>Luas Lahan (ha)</Label>
                <Input
                  type="number"
                  placeholder="1.5"
                  value={currentCalc.landArea || ""}
                  onChange={(e) => setCurrentCalc((prev) => ({ ...prev, landArea: parseFloat(e.target.value) || 0 }))}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Biaya Produksi</CardTitle>
              <CardDescription>Masukkan semua biaya dalam Rupiah</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { key: "seeds" as const, label: "Bibit" },
                { key: "fertilizer" as const, label: "Pupuk" },
                { key: "pesticide" as const, label: "Pestisida" },
                { key: "labor" as const, label: "Tenaga Kerja" },
                { key: "rent" as const, label: "Sewa Lahan" },
                { key: "equipment" as const, label: "Peralatan" },
                { key: "irrigation" as const, label: "Irigasi" },
                { key: "transport" as const, label: "Transportasi" },
                { key: "packaging" as const, label: "Pengemasan" },
                { key: "storage" as const, label: "Penyimpanan" },
                { key: "other" as const, label: "Lainnya" },
              ].map((item) => (
                <div key={item.key} className="grid grid-cols-2 gap-3 items-center">
                  <Label className="text-sm">{item.label}</Label>
                  <Input
                    type="number"
                    placeholder="0"
                    value={currentCalc.costs[item.key] || ""}
                    onChange={(e) => updateCost(item.key, parseFloat(e.target.value) || 0)}
                  />
                </div>
              ))}
              <div className="pt-3 border-t">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Total Biaya:</span>
                  <span className="text-lg font-bold text-red-600">{formatCurrency(totalCosts)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Pendapatan</CardTitle>
              <CardDescription>Data hasil panen dan penjualan</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Jumlah Hasil Panen</Label>
                  <Input
                    type="number"
                    placeholder="1000"
                    value={currentCalc.revenue.harvestAmount || ""}
                    onChange={(e) => updateRevenue("harvestAmount", parseFloat(e.target.value) || 0)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Satuan</Label>
                  <Select
                    value={currentCalc.revenue.harvestUnit}
                    onValueChange={(v) => updateRevenue("harvestUnit", v)}
                  >
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="kg">Kilogram (kg)</SelectItem>
                      <SelectItem value="ton">Ton</SelectItem>
                      <SelectItem value="kwintal">Kwintal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Harga Jual per {currentCalc.revenue.harvestUnit}</Label>
                <Input
                  type="number"
                  placeholder="15000"
                  value={currentCalc.revenue.pricePerUnit || ""}
                  onChange={(e) => updateRevenue("pricePerUnit", parseFloat(e.target.value) || 0)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Produk Rusak ({currentCalc.revenue.harvestUnit})</Label>
                  <Input
                    type="number"
                    placeholder="50"
                    value={currentCalc.revenue.damaged || ""}
                    onChange={(e) => updateRevenue("damaged", parseFloat(e.target.value) || 0)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Konsumsi Sendiri ({currentCalc.revenue.harvestUnit})</Label>
                  <Input
                    type="number"
                    placeholder="20"
                    value={currentCalc.revenue.personalUse || ""}
                    onChange={(e) => updateRevenue("personalUse", parseFloat(e.target.value) || 0)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Pendapatan Tambahan (Rp)</Label>
                <Input
                  type="number"
                  placeholder="500000"
                  value={currentCalc.revenue.otherIncome || ""}
                  onChange={(e) => updateRevenue("otherIncome", parseFloat(e.target.value) || 0)}
                />
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-3">
            <Button onClick={saveCalculation} className="flex-1" size="lg">
              <Save className="mr-2 h-5 w-5" />
              Simpan Perhitungan
            </Button>
            <Button onClick={resetForm} variant="outline" size="lg">
              Reset
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          <Card className="bg-gradient-to-br from-green-50 to-blue-50 border-green-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-6 w-6" />
                Hasil Perhitungan
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-3">
                <div className="flex justify-between p-3 bg-white rounded-lg">
                  <span className="text-gray-700">Total Biaya Produksi:</span>
                  <span className="font-bold text-red-600">{formatCurrency(totalCosts)}</span>
                </div>
                <div className="flex justify-between p-3 bg-white rounded-lg">
                  <span className="text-gray-700">Biaya per {currentCalc.revenue.harvestUnit}:</span>
                  <span className="font-bold text-gray-900">{formatCurrency(costPerUnit)}</span>
                </div>
                <div className="flex justify-between p-3 bg-white rounded-lg">
                  <span className="text-gray-700">Pendapatan Kotor:</span>
                  <span className="font-bold text-green-600">{formatCurrency(grossRevenue)}</span>
                </div>
                <div className="flex justify-between p-3 bg-white rounded-lg">
                  <span className="text-gray-700">Pendapatan Bersih:</span>
                  <span className="font-bold text-green-600">{formatCurrency(netRevenue)}</span>
                </div>
                <div className={`flex justify-between p-4 rounded-lg ${profit >= 0 ? "bg-green-100 border-green-200" : "bg-red-100 border-red-200"} border-2`}>
                  <span className="font-semibold text-gray-900 flex items-center gap-2">
                    {profit >= 0 ? <TrendingUp className="h-5 w-5 text-green-600" /> : <TrendingDown className="h-5 w-5 text-red-600" />}
                    {profit >= 0 ? "Keuntungan:" : "Kerugian:"}
                  </span>
                  <span className={`text-xl font-bold ${profit >= 0 ? "text-green-700" : "text-red-700"}`}>
                    {formatCurrency(Math.abs(profit))}
                  </span>
                </div>
                <div className="flex justify-between p-3 bg-white rounded-lg">
                  <span className="text-gray-700">Margin Keuntungan:</span>
                  <span className={`font-bold ${margin >= 0 ? "text-green-600" : "text-red-600"}`}>
                    {margin.toFixed(2)}%
                  </span>
                </div>
                <div className="flex justify-between p-3 bg-white rounded-lg">
                  <span className="text-gray-700">Break Even Point:</span>
                  <span className="font-bold text-gray-900">
                    {breakEven.toFixed(2)} {currentCalc.revenue.harvestUnit}
                  </span>
                </div>
                <div className="flex justify-between p-3 bg-white rounded-lg">
                  <span className="text-gray-700">ROI (Return on Investment):</span>
                  <span className={`font-bold ${roi >= 0 ? "text-green-600" : "text-red-600"}`}>
                    {roi.toFixed(2)}%
                  </span>
                </div>
                <div className="flex justify-between p-3 bg-white rounded-lg">
                  <span className="text-gray-700">Harga Jual Minimum:</span>
                  <span className="font-bold text-gray-900">
                    {formatCurrency(minPrice)}/{currentCalc.revenue.harvestUnit}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Simulasi Perubahan</CardTitle>
              <CardDescription>Analisis skenario harga dan hasil panen</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Jika Harga Jual Berubah:</h4>
                <div className="space-y-2 text-sm">
                  {[-20, -10, -5, 5, 10, 20].map((percent) => {
                    const newPrice = currentCalc.revenue.pricePerUnit * (1 + percent / 100)
                    const newRevenue = actualHarvest * newPrice + currentCalc.revenue.otherIncome
                    const newProfit = newRevenue - totalCosts
                    return (
                      <div key={percent} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                        <span className="text-gray-700">
                          {percent > 0 ? "+" : ""}{percent}% ({formatCurrency(newPrice)})
                        </span>
                        <span className={`font-medium ${newProfit >= 0 ? "text-green-600" : "text-red-600"}`}>
                          {formatCurrency(newProfit)}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-900 mb-3">Jika Hasil Panen Berubah:</h4>
                <div className="space-y-2 text-sm">
                  {[-20, -10, -5, 5, 10, 20].map((percent) => {
                    const newHarvest = actualHarvest * (1 + percent / 100)
                    const newRevenue = newHarvest * currentCalc.revenue.pricePerUnit + currentCalc.revenue.otherIncome
                    const newProfit = newRevenue - totalCosts
                    return (
                      <div key={percent} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                        <span className="text-gray-700">
                          {percent > 0 ? "+" : ""}{percent}% ({newHarvest.toFixed(0)} {currentCalc.revenue.harvestUnit})
                        </span>
                        <span className={`font-medium ${newProfit >= 0 ? "text-green-600" : "text-red-600"}`}>
                          {formatCurrency(newProfit)}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {calculations.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Perhitungan Tersimpan ({calculations.length})</CardTitle>
            <CardDescription>Riwayat perhitungan di browser Anda</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {calculations.map((calc) => {
                const cTotalCosts = Object.values(calc.costs).reduce((s, v) => s + v, 0)
                const cActualHarvest = calc.revenue.harvestAmount - calc.revenue.damaged - calc.revenue.personalUse
                const cGrossRevenue = cActualHarvest * calc.revenue.pricePerUnit + calc.revenue.otherIncome
                const cProfit = cGrossRevenue - cTotalCosts
                return (
                  <div key={calc.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">{calc.cropName}</h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Lahan: {calc.landArea} ha • {new Date(calc.createdAt).toLocaleDateString("id-ID")}
                      </p>
                      <div className="flex gap-4 mt-2 text-sm">
                        <span className="text-gray-700">Biaya: {formatCurrency(cTotalCosts)}</span>
                        <span className={`font-medium ${cProfit >= 0 ? "text-green-600" : "text-red-600"}`}>
                          {cProfit >= 0 ? "Untung" : "Rugi"}: {formatCurrency(Math.abs(cProfit))}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => loadCalculation(calc)}>
                        Muat
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => deleteCalculation(calc.id)}>
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
