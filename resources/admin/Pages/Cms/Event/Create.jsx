import React from "react"
import { useForm, router, usePage } from "@inertiajs/react"


import AdminLayout from "@admin/layouts/AdminLayout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function CreateEvent() {
  const { defaults = {} } = usePage().props

  const { data, setData, post, processing, errors } = useForm({
    title: "",
    slug: "",
    description: "",
    event_date: "",
    start_time: "",
    end_time: "",
    timezone: defaults.timezone ?? "Asia/Jakarta",
    location_type: defaults.location_type ?? "offline",
    venue_name: "",
    address: "",
    city: "",
    map_url: "",
    status: defaults.status ?? "draft",
    cover_image_path: "",
  })

  const submit = (e) => {
    e.preventDefault()
    post(route("cms.events.store"))
  }

  return (
    <AdminLayout title="Create Event">
      <form onSubmit={submit} className="space-y-6 max-w-4xl">
        {/* BASIC INFO */}
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Title</Label>
              <Input
                value={data.title}
                onChange={(e) => setData("title", e.target.value)}
                placeholder="Event title"
              />
              {errors.title && (
                <p className="text-sm text-red-500">{errors.title}</p>
              )}
            </div>

            <div>
              <Label>Slug</Label>
              <Input
                value={data.slug}
                onChange={(e) => setData("slug", e.target.value)}
                placeholder="event-slug (optional)"
              />
              {errors.slug && (
                <p className="text-sm text-red-500">{errors.slug}</p>
              )}
            </div>

            <div>
              <Label>Description</Label>
              <Textarea
                value={data.description}
                onChange={(e) => setData("description", e.target.value)}
                placeholder="Event description"
              />
            </div>
          </CardContent>
        </Card>

        {/* DATE & TIME */}
        <Card>
          <CardHeader>
            <CardTitle>Date & Time</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <div>
              <Label>Event Date</Label>
              <Input
                type="date"
                value={data.event_date}
                onChange={(e) => setData("event_date", e.target.value)}
              />
              {errors.event_date && (
                <p className="text-sm text-red-500">{errors.event_date}</p>
              )}
            </div>

            <div>
              <Label>Start Time</Label>
              <Input
                type="time"
                value={data.start_time}
                onChange={(e) => setData("start_time", e.target.value)}
              />
            </div>

            <div>
              <Label>End Time</Label>
              <Input
                type="time"
                value={data.end_time}
                onChange={(e) => setData("end_time", e.target.value)}
              />
            </div>

            <div>
              <Label>Timezone</Label>
              <Input
                value={data.timezone}
                onChange={(e) => setData("timezone", e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* LOCATION */}
        <Card>
          <CardHeader>
            <CardTitle>Location</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Location Type</Label>
              <Select
                value={data.location_type}
                onValueChange={(value) =>
                  setData("location_type", value)
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="offline">Offline</SelectItem>
                  <SelectItem value="online">Online</SelectItem>
                  <SelectItem value="hybrid">Hybrid</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {data.location_type !== "online" && (
              <>
                <div>
                  <Label>Venue Name</Label>
                  <Input
                    value={data.venue_name}
                    onChange={(e) =>
                      setData("venue_name", e.target.value)
                    }
                  />
                </div>

                <div>
                  <Label>Address</Label>
                  <Textarea
                    value={data.address}
                    onChange={(e) =>
                      setData("address", e.target.value)
                    }
                  />
                </div>

                <div>
                  <Label>City</Label>
                  <Input
                    value={data.city}
                    onChange={(e) => setData("city", e.target.value)}
                  />
                </div>

                <div>
                  <Label>Map URL</Label>
                  <Input
                    value={data.map_url}
                    onChange={(e) =>
                      setData("map_url", e.target.value)
                    }
                  />
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* STATUS */}
        <Card>
          <CardHeader>
            <CardTitle>Status</CardTitle>
          </CardHeader>
          <CardContent>
            <Select
              value={data.status}
              onValueChange={(value) => setData("status", value)}
            >
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="published">Published</SelectItem>
                <SelectItem value="archived">Archived</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {/* ACTIONS */}
        <div className="flex gap-3">
          <Button type="submit" disabled={processing}>
            Create Event
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => router.visit(route("cms.events.index"))}
          >
            Cancel
          </Button>
        </div>
      </form>
    </AdminLayout>
  )
}