import React from "react"
import AdminLayout from "@admin/layouts/AdminLayout"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { Badge } from "@/components/ui/badge"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export default function Dashboard() {

  /* ===== Dummy Data (Sementara) ===== */

  const totalEvents = 12
  const totalTicketTypes = 36
  const activeTicketTypes = 28

  const draftEvents = 4
  const publishedEvents = 6
  const archivedEvents = 2

  const recentEvents = [
    { title: "Music Festival", status: "draft", date: "2026-04-01" },
    { title: "Tech Conference", status: "published", date: "2026-05-12" },
    { title: "Startup Meetup", status: "archived", date: "2026-02-20" },
  ]

  /* =================================== */

  return (
    <AdminLayout title="Dashboard">

      <div className="space-y-10">

        {/* HEADER */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Dashboard Overview
          </h1>
          <p className="text-muted-foreground">
            Ringkasan performa event dan ticket type.
          </p>
        </div>

        {/* ================= OVERVIEW METRICS ================= */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">
            Overview Metrics
          </h2>

          <div className="grid gap-6 md:grid-cols-3">

            <Card>
              <CardHeader>
                <CardTitle>Total Events</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">
                  {totalEvents}
                </p>
                <p className="text-xs text-muted-foreground">
                  Semua event dalam sistem
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Total Ticket Types</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">
                  {totalTicketTypes}
                </p>
                <p className="text-xs text-muted-foreground">
                  Across all events
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Active Ticket Types</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-green-600">
                  {activeTicketTypes}
                </p>
                <p className="text-xs text-muted-foreground">
                  Siap dijual
                </p>
              </CardContent>
            </Card>

          </div>
        </div>

        {/* ================= EVENT STATUS BREAKDOWN ================= */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">
            Event Status Breakdown
          </h2>

          <div className="grid gap-6 md:grid-cols-3">

            <Card>
              <CardHeader>
                <CardTitle>Draft Events</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">
                  {draftEvents}
                </p>
                <Badge variant="outline" className="mt-2">
                  Belum dipublish
                </Badge>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Published Events</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-blue-600">
                  {publishedEvents}
                </p>
                <Badge className="mt-2">
                  Sedang aktif
                </Badge>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Archived Events</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-gray-500">
                  {archivedEvents}
                </p>
                <Badge variant="secondary" className="mt-2">
                  Tidak aktif
                </Badge>
              </CardContent>
            </Card>

          </div>
        </div>

        {/* ================= RECENT EVENTS TABLE ================= */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">
            Recent Events
          </h2>

          <Card>
            <CardContent className="pt-6">

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {recentEvents.map((event, index) => (
                    <TableRow key={index}>
                      <TableCell>{event.title}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            event.status === "published"
                              ? "default"
                              : event.status === "draft"
                                ? "outline"
                                : "secondary"
                          }
                        >
                          {event.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{event.date}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

            </CardContent>
          </Card>
        </div>

      </div>

    </AdminLayout>
  )
}