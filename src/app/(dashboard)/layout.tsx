"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { toast } from "@/hooks/use-toast"
import { getWeatherByCity } from "@/lib/weather/client"
import { WeatherData } from "@/types"
import {
  Leaf,
  LayoutDashboard,
  Brain,
  TrendingUp,
  Calculator,
  Calendar,
  GraduationCap,
  MessageSquare,
  User,
  Settings,
  Bell,
  LogOut,
  Menu,
  X,
  MapPin,
  CloudRain,
  Thermometer,
  Droplets,
  Wind,
  UserCog,
} from "lucide-react"

interface DashboardLayoutProps {
  children: React.ReactNode
}

interface NavItem {
  href: string
  label: string
  icon: React.ReactNode
  badge?: string
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname()
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [userName, setUserName] = useState("Petani")
  const [userEmail, setUserEmail] = useState("")
  const [userLocation, setUserLocation] = useState({ city: "", province: "" })
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadUserData()
    loadWeather()
  }, [])

  const loadUserData = async () => {
    try {
      const savedProfile = localStorage.getItem("userProfile")
      if (!savedProfile) return

      const profile = JSON.parse(savedProfile)
      setUserName(profile.name || "Petani")
      setUserEmail(profile.email || "demo@sahabatpetani.local")
      setUserLocation({
        city: profile.city || "Bandung",
        province: profile.province || "Jawa Barat",
      })
    } catch (error) {
      console.error("Error loading local profile:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const loadWeather = async () => {
    try {
      const savedProfile = localStorage.getItem("userProfile")
      const profile = savedProfile ? JSON.parse(savedProfile) : null
      const city = profile?.city || "Bandung"
      const province = profile?.province || "Jawa Barat"
      const weatherData = await getWeatherByCity(city, province)
      setWeather(weatherData)
    } catch (error) {
      console.error("Error loading weather:", error)
    }
  }

  const handleLogout = () => {
    toast({
      title: "Mode Demo",
      description: "Aplikasi ini berjalan tanpa login. Data tersimpan di browser Anda.",
    })
  }

  const navItems: NavItem[] = [
    {
      href: "/dashboard",
      label: "Dashboard",
      icon: <LayoutDashboard className="h-5 w-5" />,
    },
    {
      href: "/ai",
      label: "Analisis AI",
      icon: <Brain className="h-5 w-5" />,
    },
    {
      href: "/market",
      label: "Harga Pasar",
      icon: <TrendingUp className="h-5 w-5" />,
    },
    {
      href: "/business/calculator",
      label: "Kalkulator Usaha",
      icon: <Calculator className="h-5 w-5" />,
    },
    {
      href: "/business/calendar",
      label: "Kalender Tanam",
      icon: <Calendar className="h-5 w-5" />,
    },
    {
      href: "/education",
      label: "Edukasi",
      icon: <GraduationCap className="h-5 w-5" />,
    },
    {
      href: "/assistant",
      label: "TaniBot",
      icon: <MessageSquare className="h-5 w-5" />,
      badge: "AI",
    },
  ]

  const isActive = (href: string) => {
    if (href === "/dashboard") {
      return pathname === href
    }
    return pathname.startsWith(href)
  }

  // Desktop Sidebar
  const DesktopSidebar = () => (
    <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-50 lg:block lg:w-72 lg:overflow-y-auto lg:bg-white lg:border-r">
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 shrink-0 items-center gap-2 border-b px-6">
          <Leaf className="h-8 w-8 text-green-600" />
          <span className="text-xl font-bold text-green-600">SahabatPetani</span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 px-3 py-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive(item.href)
                  ? "bg-green-50 text-green-600"
                  : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <div className="flex items-center gap-3">
                {item.icon}
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-600">
                  {item.badge}
                </span>
              )}
            </Link>
          ))}

          <div className="my-4 border-t" />

          <Link
            href="/profile"
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              isActive("/profile")
                ? "bg-green-50 text-green-600"
                : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
            }`}
          >
            <User className="h-5 w-5" />
            <span>Profil</span>
          </Link>

          <Link
            href="/farms"
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              isActive("/farms")
                ? "bg-green-50 text-green-600"
                : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
            }`}
          >
            <MapPin className="h-5 w-5" />
            <span>Lahan Saya</span>
          </Link>

          <Link
            href="/settings"
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              isActive("/settings")
                ? "bg-green-50 text-green-600"
                : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
            }`}
          >
            <Settings className="h-5 w-5" />
            <span>Pengaturan</span>
          </Link>

          <Link
            href="/admin"
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              isActive("/admin")
                ? "bg-green-50 text-green-600"
                : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
            }`}
          >
            <UserCog className="h-5 w-5" />
            <span>Admin</span>
          </Link>
        </nav>

        {/* Weather Widget */}
        {weather && userLocation.city && (
          <div className="border-t p-4">
            <Card className="bg-gradient-to-br from-blue-50 to-green-50">
              <CardContent className="p-4 space-y-2">
                <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <MapPin className="h-4 w-4" />
                  <span>{userLocation.city}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Thermometer className="h-5 w-5 text-orange-500" />
                    <span className="text-2xl font-bold text-gray-900">
                      {weather.temperature}°C
                    </span>
                  </div>
                  <div className="text-right text-sm">
                    <div className="flex items-center gap-1 text-gray-600">
                      <Droplets className="h-4 w-4" />
                      <span>{weather.humidity}%</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-600">
                      <Wind className="h-4 w-4" />
                      <span>{weather.wind_speed} m/s</span>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-gray-600 capitalize">
                  {weather.weather_condition}
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Logout */}
        <div className="border-t p-4">
          <Button
            variant="outline"
            className="w-full justify-start gap-3 text-red-600 hover:bg-red-50 hover:text-red-700"
            onClick={handleLogout}
          >
            <LogOut className="h-5 w-5" />
            <span>Keluar</span>
          </Button>
        </div>
      </div>
    </aside>
  )

  // Mobile Navigation
  const MobileSidebar = () => (
    <>
      {/* Mobile Header */}
      <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:hidden">
        <button
          type="button"
          className="-m-2.5 p-2.5 text-gray-700 lg:hidden"
          onClick={() => setIsSidebarOpen(true)}
        >
          <Menu className="h-6 w-6" />
        </button>

        <div className="flex flex-1 items-center gap-x-4 self-stretch lg:gap-x-6">
          <div className="flex items-center gap-2">
            <Leaf className="h-6 w-6 text-green-600" />
            <span className="font-bold text-green-600">SahabatPetani</span>
          </div>

          <div className="ml-auto flex items-center gap-4">
            <Link href="/notifications">
              <Bell className="h-5 w-5 text-gray-600" />
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <>
          <div
            className="fixed inset-0 z-50 bg-gray-900/80 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 z-50 w-72 overflow-y-auto bg-white lg:hidden">
            <div className="flex h-full flex-col">
              <div className="flex h-16 shrink-0 items-center justify-between border-b px-6">
                <div className="flex items-center gap-2">
                  <Leaf className="h-8 w-8 text-green-600" />
                  <span className="text-xl font-bold text-green-600">SahabatPetani</span>
                </div>
                <button
                  type="button"
                  className="-m-2.5 p-2.5 text-gray-700"
                  onClick={() => setIsSidebarOpen(false)}
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <nav className="flex-1 space-y-1 px-3 py-4">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsSidebarOpen(false)}
                    className={`flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive(item.href)
                        ? "bg-green-50 text-green-600"
                        : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {item.icon}
                      <span>{item.label}</span>
                    </div>
                    {item.badge && (
                      <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-600">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                ))}

                <div className="my-4 border-t" />

                <Link
                  href="/profile"
                  onClick={() => setIsSidebarOpen(false)}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive("/profile")
                      ? "bg-green-50 text-green-600"
                      : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                >
                  <User className="h-5 w-5" />
                  <span>Profil</span>
                </Link>

                <Link
                  href="/farms"
                  onClick={() => setIsSidebarOpen(false)}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive("/farms")
                      ? "bg-green-50 text-green-600"
                      : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                >
                  <MapPin className="h-5 w-5" />
                  <span>Lahan Saya</span>
                </Link>

                <Link
                  href="/settings"
                  onClick={() => setIsSidebarOpen(false)}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive("/settings")
                      ? "bg-green-50 text-green-600"
                      : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                >
                  <Settings className="h-5 w-5" />
                  <span>Pengaturan</span>
                </Link>
              </nav>

              {weather && userLocation.city && (
                <div className="border-t p-4">
                  <Card className="bg-gradient-to-br from-blue-50 to-green-50">
                    <CardContent className="p-4 space-y-2">
                      <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                        <MapPin className="h-4 w-4" />
                        <span>{userLocation.city}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Thermometer className="h-5 w-5 text-orange-500" />
                          <span className="text-2xl font-bold text-gray-900">
                            {weather.temperature}°C
                          </span>
                        </div>
                        <div className="text-right text-sm">
                          <div className="flex items-center gap-1 text-gray-600">
                            <Droplets className="h-4 w-4" />
                            <span>{weather.humidity}%</span>
                          </div>
                          <div className="flex items-center gap-1 text-gray-600">
                            <Wind className="h-4 w-4" />
                            <span>{weather.wind_speed} m/s</span>
                          </div>
                        </div>
                      </div>
                      <p className="text-xs text-gray-600 capitalize">
                        {weather.weather_condition}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              )}

              <div className="border-t p-4">
                <Button
                  variant="outline"
                  className="w-full justify-start gap-3 text-red-600 hover:bg-red-50 hover:text-red-700"
                  onClick={() => {
                    setIsSidebarOpen(false)
                    handleLogout()
                  }}
                >
                  <LogOut className="h-5 w-5" />
                  <span>Keluar</span>
                </Button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  )

  // Desktop Header
  const DesktopHeader = () => (
    <div className="sticky top-0 z-40 hidden lg:flex lg:h-16 lg:shrink-0 lg:items-center lg:gap-x-4 lg:border-b lg:bg-white lg:px-4 lg:shadow-sm sm:gap-x-6 sm:px-6">
      <div className="flex flex-1 items-center gap-x-4 self-stretch lg:gap-x-6">
        <div className="flex items-center gap-2">
          <span className="text-lg font-medium text-gray-900">
            Selamat datang, {userName}!
          </span>
        </div>

        <div className="ml-auto flex items-center gap-4">
          <Link
            href="/notifications"
            className="relative rounded-full p-1 text-gray-600 hover:text-gray-900"
          >
            <Bell className="h-6 w-6" />
          </Link>

          <div className="h-6 w-px bg-gray-200" />

          <div className="flex items-center gap-3">
            <div className="text-right text-sm">
              <p className="font-medium text-gray-900">{userName}</p>
              <p className="text-gray-500">{userEmail}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center space-y-4">
          <Leaf className="h-16 w-16 text-green-600 mx-auto animate-pulse" />
          <p className="text-gray-600">Memuat...</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <div>
        <DesktopSidebar />
        <MobileSidebar />

        <div className="lg:pl-72">
          <DesktopHeader />
          <main className="py-6 px-4 sm:px-6 lg:px-8">
            {children}
          </main>
        </div>
      </div>
    </>
  )
}
