"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TrendingUp, TrendingDown, Minus, Search, Filter } from "lucide-react"

type Commodity = {
  id: string
  name: string
  category: string
  price: number
  unit: string
  change: number
  changePercent: number
  market: string
  province: string
  city: string
  lastUpdate: string
}

const mockCommodities: Commodity[] = [
  { id: "1", name: "Beras Premium", category: "Pangan", price: 14500, unit: "kg", change: 500, changePercent: 3.6, market: "Pasar Induk Kramat Jati", province: "DKI Jakarta", city: "Jakarta Timur", lastUpdate: "2026-07-12" },
  { id: "2", name: "Gabah Kering Giling", category: "Pangan", price: 6800, unit: "kg", change: -200, changePercent: -2.9, market: "Pasar Induk Karawang", province: "Jawa Barat", city: "Karawang", lastUpdate: "2026-07-12" },
  { id: "3", name: "Jagung Pipilan", category: "Pangan", price: 5200, unit: "kg", change: 0, changePercent: 0, market: "Pasar Induk Malang", province: "Jawa Timur", city: "Malang", lastUpdate: "2026-07-12" },
  { id: "4", name: "Cabai Merah Keriting", category: "Sayuran", price: 45000, unit: "kg", change: 8000, changePercent: 21.6, market: "Pasar Induk Kramat Jati", province: "DKI Jakarta", city: "Jakarta Timur", lastUpdate: "2026-07-12" },
  { id: "5", name: "Cabai Rawit Hijau", category: "Sayuran", price: 52000, unit: "kg", change: 5000, changePercent: 10.6, market: "Pasar Induk Cibitung", province: "Jawa Barat", city: "Bekasi", lastUpdate: "2026-07-12" },
  { id: "6", name: "Bawang Merah", category: "Sayuran", price: 38000, unit: "kg", change: -3000, changePercent: -7.3, market: "Pasar Induk Brebes", province: "Jawa Tengah", city: "Brebes", lastUpdate: "2026-07-12" },
  { id: "7", name: "Bawang Putih", category: "Sayuran", price: 42000, unit: "kg", change: 2000, changePercent: 5.0, market: "Pasar Induk Kramat Jati", province: "DKI Jakarta", city: "Jakarta Timur", lastUpdate: "2026-07-12" },
  { id: "8", name: "Tomat Buah", category: "Sayuran", price: 8500, unit: "kg", change: -500, changePercent: -5.6, market: "Pasar Induk Bandung", province: "Jawa Barat", city: "Bandung", lastUpdate: "2026-07-12" },
  { id: "9", name: "Kentang", category: "Sayuran", price: 12000, unit: "kg", change: 1000, changePercent: 9.1, market: "Pasar Induk Batu", province: "Jawa Timur", city: "Batu", lastUpdate: "2026-07-12" },
  { id: "10", name: "Wortel", category: "Sayuran", price: 7500, unit: "kg", change: 0, changePercent: 0, market: "Pasar Induk Lembang", province: "Jawa Barat", city: "Bandung Barat", lastUpdate: "2026-07-12" },
  { id: "11", name: "Kedelai Lokal", category: "Pangan", price: 11500, unit: "kg", change: 500, changePercent: 4.5, market: "Pasar Induk Jember", province: "Jawa Timur", city: "Jember", lastUpdate: "2026-07-12" },
  { id: "12", name: "Kacang Tanah", category: "Pangan", price: 24000, unit: "kg", change: -1000, changePercent: -4.0, market: "Pasar Induk Tuban", province: "Jawa Timur", city: "Tuban", lastUpdate: "2026-07-12" },
]

export default function MarketPage() {
  const [commodities, setCommodities] = useState<Commodity[]>([])
  const [filteredCommodities, setFilteredCommodities] = useState<Commodity[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [provinceFilter, setProvinceFilter] = useState("all")

  useEffect(() => {
    setCommodities(mockCommodities)
    setFilteredCommodities(mockCommodities)
  }, [])

  useEffect(() => {
    let filtered = commodities

    if (searchQuery) {
      filtered = filtered.filter((c) =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    if (categoryFilter !== "all") {
      filtered = filtered.filter((c) => c.category === categoryFilter)
    }

    if (provinceFilter !== "all") {
      filtered = filtered.filter((c) => c.province === provinceFilter)
    }

    setFilteredCommodities(filtered)
  }, [searchQuery, categoryFilter, provinceFilter, commodities])

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(value)
  }

  const getTrendIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="h-4 w-4 text-green-600" />
    if (change < 0) return <TrendingDown className="h-4 w-4 text-red-600" />
    return <Minus className="h-4 w-4 text-gray-600" />
  }

  const getTrendColor = (change: number) => {
    if (change > 0) return "text-green-600 bg-green-50"
    if (change < 0) return "text-red-600 bg-red-50"
    return "text-gray-600 bg-gray-50"
  }

  const provinces = ["all", ...Array.from(new Set(commodities.map((c) => c.province)))]
  const categories = ["all", ...Array.from(new Set(commodities.map((c) => c.category)))]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Harga Pasar Komoditas</h1>
        <p className="mt-2 text-gray-600">
          Pantau harga komoditas pertanian terkini dari berbagai pasar induk di Indonesia.
        </p>
      </div>

      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-4">
          <p className="text-sm text-blue-900">
            <strong>📊 Data Simulasi:</strong> Ini adalah data simulasi untuk demo. Dalam aplikasi production, data akan terhubung dengan API harga pasar resmi.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Filter & Pencarian</CardTitle>
          <CardDescription>
            Total: {filteredCommodities.length} komoditas
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Cari nama komoditas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Kategori" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Kategori</SelectItem>
                {categories.slice(1).map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={provinceFilter} onValueChange={setProvinceFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Provinsi" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Provinsi</SelectItem>
                {provinces.slice(1).map((prov) => (
                  <SelectItem key={prov} value={prov}>
                    {prov}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {(searchQuery || categoryFilter !== "all" || provinceFilter !== "all") && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearchQuery("")
                setCategoryFilter("all")
                setProvinceFilter("all")
              }}
            >
              <Filter className="mr-2 h-4 w-4" />
              Reset Filter
            </Button>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredCommodities.map((commodity) => (
          <Card key={commodity.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{commodity.name}</CardTitle>
                  <CardDescription className="mt-1">
                    <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-100 text-blue-600">
                      {commodity.category}
                    </span>
                  </CardDescription>
                </div>
                <div className={`rounded-full p-2 ${getTrendColor(commodity.change)}`}>
                  {getTrendIcon(commodity.change)}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-3xl font-bold text-gray-900">
                  {formatCurrency(commodity.price)}
                </p>
                <p className="text-sm text-gray-600">per {commodity.unit}</p>
              </div>

              <div className="flex items-center gap-2">
                <span
                  className={`text-sm font-medium px-2 py-1 rounded ${getTrendColor(commodity.change)}`}
                >
                  {commodity.change > 0 && "+"}
                  {formatCurrency(commodity.change)}
                </span>
                <span
                  className={`text-sm font-medium ${commodity.change > 0 ? "text-green-600" : commodity.change < 0 ? "text-red-600" : "text-gray-600"}`}
                >
                  {commodity.change > 0 && "+"}
                  {commodity.changePercent.toFixed(1)}%
                </span>
              </div>

              <div className="pt-3 border-t space-y-1 text-sm text-gray-600">
                <p><strong>Pasar:</strong> {commodity.market}</p>
                <p><strong>Lokasi:</strong> {commodity.city}, {commodity.province}</p>
                <p><strong>Update:</strong> {new Date(commodity.lastUpdate).toLocaleDateString("id-ID")}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredCommodities.length === 0 && (
        <Card className="border-dashed">
          <CardContent className="p-12 text-center">
            <Search className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">
              Tidak ada komoditas yang sesuai dengan filter Anda.
            </p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => {
                setSearchQuery("")
                setCategoryFilter("all")
                setProvinceFilter("all")
              }}
            >
              Reset Filter
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
