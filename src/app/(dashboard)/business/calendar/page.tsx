"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { toast } from "@/hooks/use-toast"
import {
  Calendar as CalendarIcon,
  Plus,
  Edit,
  Trash2,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

type CalendarEvent = {
  id: string
  title: string
  category: string
  date: string
  time: string
  priority: string
  notes: string
  completed: boolean
  farmId?: string
  createdAt: string
}

const categories = [
  { value: "persiapan", label: "Persiapan Lahan", color: "bg-amber-500" },
  { value: "penanaman", label: "Penanaman", color: "bg-green-500" },
  { value: "pemupukan", label: "Pemupukan", color: "bg-blue-500" },
  { value: "penyiraman", label: "Penyiraman", color: "bg-cyan-500" },
  { value: "penyemprotan", label: "Penyemprotan", color: "bg-purple-500" },
  { value: "pemeriksaan", label: "Pemeriksaan", color: "bg-yellow-500" },
  { value: "panen", label: "Panen", color: "bg-red-500" },
  { value: "lainnya", label: "Lainnya", color: "bg-gray-500" },
]

const priorities = [
  { value: "rendah", label: "Rendah" },
  { value: "sedang", label: "Sedang" },
  { value: "tinggi", label: "Tinggi" },
]

export default function BusinessCalendarPage() {
  const [events, setEvents] = useState<CalendarEvent[]>([])
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    category: "penanaman",
    date: "",
    time: "",
    priority: "sedang",
    notes: "",
  })

  useEffect(() => {
    const saved = localStorage.getItem("calendarEvents")
    if (saved) setEvents(JSON.parse(saved))
  }, [])

  const saveEvents = (newEvents: CalendarEvent[]) => {
    setEvents(newEvents)
    localStorage.setItem("calendarEvents", JSON.stringify(newEvents))
  }

  const openDialog = (event?: CalendarEvent) => {
    if (event) {
      setEditingEvent(event)
      setFormData({
        title: event.title,
        category: event.category,
        date: event.date,
        time: event.time,
        priority: event.priority,
        notes: event.notes,
      })
    } else {
      setEditingEvent(null)
      setFormData({
        title: "",
        category: "penanaman",
        date: selectedDate.toISOString().split("T")[0],
        time: "",
        priority: "sedang",
        notes: "",
      })
    }
    setIsDialogOpen(true)
  }

  const closeDialog = () => {
    setIsDialogOpen(false)
    setEditingEvent(null)
  }

  const handleSubmit = () => {
    if (!formData.title || !formData.date) {
      toast({ title: "Data belum lengkap", description: "Judul dan tanggal wajib diisi.", variant: "destructive" })
      return
    }

    if (editingEvent) {
      const updated = events.map((e) =>
        e.id === editingEvent.id ? { ...editingEvent, ...formData } : e
      )
      saveEvents(updated)
      toast({ title: "Kegiatan diperbarui" })
    } else {
      const newEvent: CalendarEvent = {
        id: crypto.randomUUID(),
        ...formData,
        completed: false,
        createdAt: new Date().toISOString(),
      }
      saveEvents([newEvent, ...events])
      toast({ title: "Kegiatan ditambahkan" })
    }
    closeDialog()
  }

  const deleteEvent = (id: string) => {
    saveEvents(events.filter((e) => e.id !== id))
    toast({ title: "Kegiatan dihapus" })
  }

  const toggleComplete = (id: string) => {
    const updated = events.map((e) => (e.id === id ? { ...e, completed: !e.completed } : e))
    saveEvents(updated)
  }

  const getEventsForDate = (date: Date) => {
    const dateStr = date.toISOString().split("T")[0]
    return events.filter((e) => e.date === dateStr)
  }

  const getUpcomingEvents = () => {
    const today = new Date().toISOString().split("T")[0]
    return events
      .filter((e) => e.date >= today && !e.completed)
      .sort((a, b) => {
        if (a.date !== b.date) return a.date.localeCompare(b.date)
        return a.time.localeCompare(b.time)
      })
      .slice(0, 10)
  }

  const prevMonth = () => {
    setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1, 1))
  }

  const nextMonth = () => {
    setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 1))
  }

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days: (Date | null)[] = []
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i))
    }
    return days
  }

  const getCategoryColor = (category: string) => {
    return categories.find((c) => c.value === category)?.color || "bg-gray-500"
  }

  const getCategoryLabel = (category: string) => {
    return categories.find((c) => c.value === category)?.label || category
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "tinggi": return "text-red-600 bg-red-50"
      case "sedang": return "text-yellow-600 bg-yellow-50"
      case "rendah": return "text-blue-600 bg-blue-50"
      default: return "text-gray-600 bg-gray-50"
    }
  }

  const monthNames = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ]

  const dayNames = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"]

  const upcomingEvents = getUpcomingEvents()

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Kalender Tanam</h1>
          <p className="mt-2 text-gray-600">
            Kelola jadwal dan pengingat kegiatan pertanian Anda
          </p>
        </div>
        <Button onClick={() => openDialog()} size="lg">
          <Plus className="mr-2 h-5 w-5" />
          Tambah Kegiatan
        </Button>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <CalendarIcon className="h-5 w-5" />
                  {monthNames[selectedDate.getMonth()]} {selectedDate.getFullYear()}
                </CardTitle>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" onClick={prevMonth}>
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedDate(new Date())}
                  >
                    Hari Ini
                  </Button>
                  <Button variant="outline" size="icon" onClick={nextMonth}>
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-1">
                {dayNames.map((day) => (
                  <div key={day} className="text-center text-sm font-medium text-gray-600 py-2">
                    {day}
                  </div>
                ))}
                {getDaysInMonth(selectedDate).map((day, index) => {
                  if (!day) {
                    return <div key={`empty-${index}`} className="aspect-square" />
                  }

                  const dayEvents = getEventsForDate(day)
                  const isToday =
                    day.toDateString() === new Date().toDateString()

                  return (
                    <button
                      key={day.toISOString()}
                      onClick={() => {
                        setSelectedDate(day)
                        openDialog()
                      }}
                      className={`aspect-square p-1 rounded-lg border transition-colors ${
                        isToday
                          ? "border-green-500 bg-green-50"
                          : "border-gray-200 hover:bg-gray-50"
                      }`}
                    >
                      <div className="text-sm font-medium text-gray-900">
                        {day.getDate()}
                      </div>
                      {dayEvents.length > 0 && (
                        <div className="flex flex-wrap gap-0.5 mt-1">
                          {dayEvents.slice(0, 3).map((event) => (
                            <div
                              key={event.id}
                              className={`h-1 w-1 rounded-full ${getCategoryColor(event.category)}`}
                            />
                          ))}
                        </div>
                      )}
                    </button>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Kegiatan Mendatang</CardTitle>
              <CardDescription>{upcomingEvents.length} kegiatan</CardDescription>
            </CardHeader>
            <CardContent>
              {upcomingEvents.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-8">
                  Belum ada kegiatan terjadwal
                </p>
              ) : (
                <div className="space-y-3">
                  {upcomingEvents.map((event) => (

                    <div
                      key={event.id}
                      className="flex items-start gap-3 p-3 border rounded-lg hover:bg-gray-50"
                    >
                      <button
                        onClick={() => toggleComplete(event.id)}
                        className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center mt-0.5 ${
                          event.completed
                            ? "bg-green-600 border-green-600"
                            : "border-gray-300 hover:border-green-600"
                        }`}
                      >
                        {event.completed && <Check className="h-3 w-3 text-white" />}
                      </button>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <div className={`h-2 w-2 rounded-full ${getCategoryColor(event.category)}`} />
                          <span className="text-xs text-gray-500">
                            {getCategoryLabel(event.category)}
                          </span>
                        </div>
                        <p className={`text-sm font-medium ${event.completed ? "line-through text-gray-400" : "text-gray-900"}`}>
                          {event.title}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-gray-500">
                            {new Date(event.date).toLocaleDateString("id-ID", {
                              day: "numeric",
                              month: "short",
                            })}
                          </span>
                          {event.time && (
                            <>
                              <span className="text-xs text-gray-400">•</span>
                              <span className="text-xs text-gray-500">{event.time}</span>
                            </>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openDialog(event)}
                        >
                          <Edit className="h-4 w-4 text-blue-600" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => deleteEvent(event.id)}
                        >
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingEvent ? "Edit Kegiatan" : "Tambah Kegiatan"}
            </DialogTitle>
            <DialogDescription>
              Atur jadwal kegiatan pertanian Anda
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="event-title">Judul Kegiatan *</Label>
              <Input
                id="event-title"
                placeholder="Pemupukan Lahan A"
                value={formData.title}
                onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="event-date">Tanggal *</Label>
                <Input
                  id="event-date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData((prev) => ({ ...prev, date: e.target.value }))}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="event-time">Waktu</Label>
                <Input
                  id="event-time"
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData((prev) => ({ ...prev, time: e.target.value }))}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="event-category">Kategori</Label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, category: value }))}
              >
                <SelectTrigger id="event-category">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.value} value={cat.value}>
                      <div className="flex items-center gap-2">
                        <div className={`h-3 w-3 rounded-full ${cat.color}`} />
                        {cat.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="event-priority">Prioritas</Label>
              <Select
                value={formData.priority}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, priority: value }))}
              >
                <SelectTrigger id="event-priority">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {priorities.map((p) => (
                    <SelectItem key={p.value} value={p.value}>
                      {p.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="event-notes">Catatan</Label>
              <Textarea
                id="event-notes"
                placeholder="Detail kegiatan..."
                value={formData.notes}
                onChange={(e) => setFormData((prev) => ({ ...prev, notes: e.target.value }))}
                rows={3}
              />
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <Button onClick={handleSubmit} className="flex-1">
              {editingEvent ? "Simpan Perubahan" : "Tambah Kegiatan"}
            </Button>
            <Button variant="outline" onClick={closeDialog}>
              Batal
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
