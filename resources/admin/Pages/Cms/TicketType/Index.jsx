import React from "react";
import { router, usePage } from "@inertiajs/react";

import AdminLayout from "@admin/layouts/AdminLayout";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function TicketTypeIndex() {
  const { event, ticketTypes, filters } = usePage().props;

  const tickets = ticketTypes?.data ?? [];
  const links = ticketTypes?.links ?? [];
  const safeFilters = filters ?? {};

  const handleSearch = (e) => {
    router.get(
      route("cms.ticket-types.index", event.id),
      { ...filters, q: e.target.value },
      { preserveState: true }
    );
  };

  const handleSort = (value) => {
    router.get(
      route("cms.ticket-types.index", event.id),
      { ...safeFilters, sort: value },
      { preserveState: true }
    );
  };

  const handleFilterActive = (value) => {
    router.get(
      route("cms.ticket-types.index", event.id),
      { ...filters, active: value },
      { preserveState: true }
    );
  };

  return (
    <AdminLayout title="Ticket Types">
      <div className="space-y-6">
        {/* EVENT SUMMARY */}
        <Card>
          <CardHeader>
            <CardTitle>{event.title}</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            <p>Date: {event.event_date}</p>
            <p>Status: {event.status}</p>
          </CardContent>
        </Card>

        {/* FILTER BAR */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-3">
            <Input
              placeholder="Search ticket..."
              defaultValue={filters?.q ?? ""}
              onChange={handleSearch}
              className="w-64"
            />

            <Select Value={filters?.active ?? "all"} onValueChange={handleFilterActive}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>

            <Select Value={filters?.sort ?? "newest"} onValueChange={handleSort}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sort By" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="oldest">Oldest</SelectItem>
                <SelectItem value="price_asc">Price ↑</SelectItem>
                <SelectItem value="price_desc">Price ↓</SelectItem>
                <SelectItem value="name_asc">Name A-Z</SelectItem>
                <SelectItem value="name_desc">Name Z-A</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            onClick={() => router.visit(route("cms.events.ticket-types.create", event.id))}
          >
            + Add Ticket Type
          </Button>
        </div>

        {/* TABLE */}
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Quota</TableHead>
                  <TableHead>Sold</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {ticketTypes.data.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center">
                      No ticket types found.
                    </TableCell>
                  </TableRow>
                )}

                {tickets.map((ticket) => (
                  <TableRow key={ticket.id}>
                    <TableCell>
                      <div className="font-medium">{ticket.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {ticket.description}
                      </div>
                    </TableCell>

                    <TableCell>
                      {ticket.currency} {Number(ticket.price).toLocaleString()}
                    </TableCell>

                    <TableCell>{ticket.quota}</TableCell>

                    <TableCell>{ticket.sold}</TableCell>

                    <TableCell>
                      {ticket.is_active ? (
                        <Badge variant="default">Active</Badge>
                      ) : (
                        <Badge variant="secondary">Inactive</Badge>
                      )}
                    </TableCell>

                    <TableCell className="text-right space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          router.visit(
                            route("cms.events.ticket-types.edit", [event.id, ticket.id])
                          )
                        }
                      >
                        Edit
                      </Button>

                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => {
                          if (confirm("Delete this ticket type?")) {
                            router.delete(
                              route("cms.ticket-types.destroy", [event.id, ticket.id])
                            );
                          }
                        }}
                      >
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* PAGINATION */}
        <div className="flex justify-end gap-2">
          {links.map((link, i) => (
            <Button
              key={i}
              variant={link.active ? "default" : "outline"}
              size="sm"
              disabled={!link.url}
              onClick={() => link.url && router.visit(link.url)}
              dangerouslySetInnerHTML={{ __html: link.label }}
            />
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
