import React from "react"
import { router, usePage } from "@inertiajs/react"

import AdminLayout from "@admin/Layouts/AdminLayout"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { Plus, MoreHorizontal } from "lucide-react"

export default function EventIndex() {
  const page = usePage()
  const events = page.props.events
  const filters = page.props.filters || {}

  const updateFilter = (key, value) => {
    router.get(
      route("cms.events.index"),
      { ...filters, [key]: value },
      { preserveState: true, replace: true }
    )
  }

  return (
    <AdminLayout title="Events">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Events</h1>

        <Button onClick={() => router.visit(route("cms.events.create"))}>
          <Plus className="w-4 h-4 mr-2" />
          Create Event
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-4">
        <Input
          placeholder="Search event..."
          defaultValue={filters?.q ?? ""}
          onBlur={(e) => updateFilter("q", e.target.value)}
          className="w-64"
        />

        <Select
          value={filters?.status ?? "all"}
          onValueChange={(value) =>
            updateFilter("status", value === "all" ? null : value)
          }
        >
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
            <SelectItem value="published">Published</SelectItem>
            <SelectItem value="archived">Archived</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={filters?.sort ?? "newest"}
          onValueChange={(value) => updateFilter("sort", value)}
        >
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest</SelectItem>
            <SelectItem value="oldest">Oldest</SelectItem>
            <SelectItem value="event_date_asc">Event Date ↑</SelectItem>
            <SelectItem value="event_date_desc">Event Date ↓</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="rounded-md border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {events.data.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-6">
                  No events found.
                </TableCell>
              </TableRow>
            )}

            {events.data.map((event) => (
              <TableRow key={event.id}>
                <TableCell className="font-medium">
                  {event.title}
                </TableCell>

                <TableCell>
                  {event.event_date} {event.start_time}
                </TableCell>

                <TableCell>
                  {event.location_type === "online"
                    ? "Online"
                    : event.city || "-"}
                </TableCell>

                <TableCell>
                  <Badge
                    variant={
                      event.status === "published"
                        ? "success"
                        : event.status === "draft"
                        ? "secondary"
                        : "outline"
                    }
                  >
                    {event.status}
                  </Badge>
                </TableCell>

                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        onClick={() =>
                          router.visit(
                            route("cms.events.edit", event.id)
                          )
                        }
                      >
                        Edit
                      </DropdownMenuItem>

                      <DropdownMenuItem
                        className="text-red-600"
                        onClick={() => {
                          if (
                            confirm(
                              "Are you sure you want to delete this event?"
                            )
                          ) {
                            router.delete(
                              route("cms.events.destroy", event.id)
                            )
                          }
                        }}
                      >
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {events.meta && (
        <div className="flex items-center justify-between mt-6">
          <div className="text-sm text-muted-foreground">
            Page {events.meta.current_page} of {events.meta.last_page}
          </div>

          <div className="flex gap-2">
            {events.links.map((link, index) => (
              <Button
                key={index}
                variant={link.active ? "default" : "outline"}
                disabled={!link.url}
                onClick={() => link.url && router.visit(link.url)}
              >
                {link.label.replace("&laquo;", "«").replace("&raquo;", "»")}
              </Button>
            ))}
          </div>
        </div>
      )}
    </AdminLayout>
  )
}