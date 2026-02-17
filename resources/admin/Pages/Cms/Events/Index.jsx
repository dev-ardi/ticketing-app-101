import React from "react";
import { Link, router, usePage } from "@inertiajs/react";
import AdminLayout from "@admin/Layouts/AdminLayout";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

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

function formatDate(dateStr) {
  if (!dateStr) return "-";
  try {
    return new Intl.DateTimeFormat("id-ID", { dateStyle: "medium" }).format(
      new Date(dateStr)
    );
  } catch {
    return dateStr;
  }
}

function formatTime(timeStr) {
  if (!timeStr) return "";
  // handle "HH:mm:ss" or "HH:mm"
  return String(timeStr).slice(0, 5);
}

function statusBadge(status) {
  const s = (status || "").toLowerCase();
  if (s === "published") return <Badge>Published</Badge>;
  if (s === "archived") return <Badge variant="secondary">Archived</Badge>;
  return <Badge variant="outline">Draft</Badge>;
}

function pickParams(obj) {
  // buang null/empty supaya URL bersih
  const out = {};
  Object.entries(obj).forEach(([k, v]) => {
    if (v === null || v === undefined) return;
    if (typeof v === "string" && v.trim() === "") return;
    out[k] = v;
  });
  return out;
}

export default function Index() {
  const { props } = usePage();
  const events = props.events;     // paginator
  const filters = props.filters || {};

  const [form, setForm] = React.useState({
    q: filters.q ?? "",
    status: filters.status ?? "",
    date: filters.date ?? "",
    sort: filters.sort ?? "newest",
    perPage: String(filters.perPage ?? 10),
  });

  const [submitting, setSubmitting] = React.useState(false);

  const submit = React.useCallback(
    (next = form) => {
      setSubmitting(true);
      router.get("/cms/events", pickParams(next), {
        preserveScroll: true,
        preserveState: true,
        replace: true,
        onFinish: () => setSubmitting(false),
      });
    },
    [form]
  );

  const reset = () => {
    const next = { q: "", status: "", date: "", sort: "newest", perPage: "10" };
    setForm(next);
    submit(next);
  };

  const onDelete = (id) => {
    if (!confirm("Yakin ingin menghapus event ini?")) return;
    router.delete(`/cms/events/${id}`, {
      preserveScroll: true,
    });
  };

  return (
    <AdminLayout title="Events">
      <div className="space-y-5">
        {/* Top header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <h1 className="text-2xl font-semibold tracking-tight">Events</h1>
            <p className="text-sm text-muted-foreground">
              Kelola daftar event, status publikasi, dan pengaturan dasar.
            </p>
          </div>

          <Button asChild>
            <Link href="/cms/events/create">Tambah Event</Link>
          </Button>
        </div>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Daftar Event</CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            {/* Filters */}
            <div className="grid gap-4 md:grid-cols-12">
              <div className="md:col-span-4 space-y-2">
                <Label>Cari</Label>
                <Input
                  placeholder="Cari title / slug..."
                  value={form.q}
                  onChange={(e) => setForm((s) => ({ ...s, q: e.target.value }))}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") submit();
                  }}
                />
              </div>

              <div className="md:col-span-2 space-y-2">
                <Label>Status</Label>
                <Select
                  value={form.status || "all"}
                  onValueChange={(v) => {
                    const next = { ...form, status: v === "all" ? "" : v };
                    setForm(next);
                    submit(next);
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="All" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="published">Published</SelectItem>
                    <SelectItem value="archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="md:col-span-3 space-y-2">
                <Label>Tanggal</Label>
                <Input
                  type="date"
                  value={form.date}
                  onChange={(e) => {
                    const next = { ...form, date: e.target.value };
                    setForm(next);
                    submit(next);
                  }}
                />
              </div>

              <div className="md:col-span-2 space-y-2">
                <Label>Sort</Label>
                <Select
                  value={form.sort}
                  onValueChange={(v) => {
                    const next = { ...form, sort: v };
                    setForm(next);
                    submit(next);
                  }}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="oldest">Oldest</SelectItem>
                    <SelectItem value="event_date_asc">Event date (asc)</SelectItem>
                    <SelectItem value="event_date_desc">Event date (desc)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="md:col-span-1 space-y-2">
                <Label>Per</Label>
                <Select
                  value={form.perPage}
                  onValueChange={(v) => {
                    const next = { ...form, perPage: v };
                    setForm(next);
                    submit(next);
                  }}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="10">10</SelectItem>
                    <SelectItem value="20">20</SelectItem>
                    <SelectItem value="50">50</SelectItem>
                    <SelectItem value="100">100</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="md:col-span-12 flex items-center gap-2 pt-1">
                <Button
                  variant="outline"
                  onClick={() => submit()}
                  disabled={submitting}
                >
                  Apply
                </Button>
                <Button variant="ghost" onClick={reset} disabled={submitting}>
                  Reset
                </Button>

                <div className="ml-auto text-xs text-muted-foreground">
                  {events?.total ? (
                    <>
                      Total: <span className="font-medium">{events.total}</span>
                    </>
                  ) : (
                    " "
                  )}
                </div>
              </div>
            </div>

            <Separator />

            {/* Table */}
            <div className="rounded-lg border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead className="w-[180px]">Date & Time</TableHead>
                    <TableHead className="w-[140px]">Location</TableHead>
                    <TableHead className="w-[120px]">Status</TableHead>
                    <TableHead className="w-[90px] text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {events?.data?.length ? (
                    events.data.map((ev) => (
                      <TableRow key={ev.id}>
                        <TableCell className="align-top">
                          <div className="space-y-1">
                            <div className="font-medium leading-tight">
                              {ev.title}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              /{ev.slug}
                            </div>
                          </div>
                        </TableCell>

                        <TableCell className="align-top">
                          <div className="text-sm">
                            {formatDate(ev.event_date)}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {formatTime(ev.start_time)}
                            {ev.end_time ? ` - ${formatTime(ev.end_time)}` : ""}
                          </div>
                        </TableCell>

                        <TableCell className="align-top">
                          <div className="text-sm capitalize">
                            {ev.location_type || "-"}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {ev.city || "-"}
                          </div>
                        </TableCell>

                        <TableCell className="align-top">
                          {statusBadge(ev.status)}
                        </TableCell>

                        <TableCell className="align-top text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="outline" size="sm">
                                Actions
                              </Button>
                            </DropdownMenuTrigger>

                            <DropdownMenuContent align="end" className="w-44">
                              <DropdownMenuItem asChild>
                                <Link href={`/cms/events/${ev.id}/edit`}>
                                  Edit
                                </Link>
                              </DropdownMenuItem>

                              <DropdownMenuItem asChild>
                                <Link href={`/cms/events/${ev.id}/ticket-types`}>
                                  Ticket Types
                                </Link>
                              </DropdownMenuItem>

                              <DropdownMenuItem
                                className="text-destructive focus:text-destructive"
                                onClick={() => onDelete(ev.id)}
                              >
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={5} className="py-10 text-center text-sm text-muted-foreground">
                        Belum ada event. Klik <span className="font-medium">Tambah Event</span> untuk membuat yang pertama.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>

            {/* Pagination */}
            {events?.links?.length ? (
              <div className="flex items-center justify-between gap-3 pt-2">
                <div className="text-xs text-muted-foreground">
                  Page {events.current_page} of {events.last_page}
                </div>

                <div className="flex flex-wrap gap-2 justify-end">
                  {events.links.map((l, idx) => {
                    const label = String(l.label)
                      .replace(/&laquo;|&raquo;/g, "")
                      .replace(/<[^>]*>/g, "")
                      .trim();

                    const disabled = !l.url;
                    const active = !!l.active;

                    return (
                      <Button
                        key={idx}
                        asChild={!disabled}
                        variant={active ? "default" : "outline"}
                        size="sm"
                        className={disabled ? "pointer-events-none opacity-50" : ""}
                      >
                        {!disabled ? (
                          <Link href={l.url} preserveScroll preserveState>
                            {label}
                          </Link>
                        ) : (
                          <span>{label}</span>
                        )}
                      </Button>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
