import React from "react";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import AdminLayout from "@admin/Layouts/AdminLayout";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function CreateEdit() {
  const { props } = usePage();
  const mode = props.mode; // 'create' | 'edit'
  const defaults = props.defaults || {};
  const event = props.event || null;

  const isEdit = mode === "edit";

  const { data, setData, post, put, processing, errors } = useForm({
    title: event?.title ?? "",
    slug: event?.slug ?? "",
    description: event?.description ?? "",

    event_date: event?.event_date ?? "",
    start_time: event?.start_time ? String(event.start_time).slice(0, 5) : "",
    end_time: event?.end_time ? String(event.end_time).slice(0, 5) : "",

    timezone: event?.timezone ?? defaults.timezone ?? "Asia/Jakarta",

    location_type: event?.location_type ?? defaults.location_type ?? "offline",
    venue_name: event?.venue_name ?? "",
    address: event?.address ?? "",
    city: event?.city ?? "",
    map_url: event?.map_url ?? "",

    status: event?.status ?? defaults.status ?? "draft",
  });

  const submit = (e) => {
    e.preventDefault();
    if (isEdit) {
      put(`/cms/events/${event.id}`, { preserveScroll: true });
    } else {
      post("/cms/events", { preserveScroll: true });
    }
  };

  return (
    <AdminLayout title={isEdit ? "Edit Event" : "Create Event"}>
      <Head title={isEdit ? "Edit Event" : "Create Event"} />

      <div className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <h1 className="text-2xl font-semibold tracking-tight">
              {isEdit ? "Edit Event" : "Create Event"}
            </h1>
            <p className="text-sm text-muted-foreground">
              {isEdit ? "Perbarui detail event dan status publikasi." : "Buat event baru untuk ditampilkan di frontend."}
            </p>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" asChild>
              <Link href="/cms/events">Kembali</Link>
            </Button>
            <Button onClick={submit} disabled={processing}>
              {processing ? "Menyimpan..." : "Simpan"}
            </Button>
          </div>
        </div>

        <form onSubmit={submit} className="space-y-5">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Informasi Utama</CardTitle>
              <CardDescription>Field inti untuk event.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid gap-4 md:grid-cols-12">
                <div className="md:col-span-8 space-y-2">
                  <Label>Title *</Label>
                  <Input
                    value={data.title}
                    onChange={(e) => setData("title", e.target.value)}
                    placeholder="Contoh: Konser Musik 2026"
                  />
                  {errors.title && <p className="text-sm text-destructive">{errors.title}</p>}
                </div>

                <div className="md:col-span-4 space-y-2">
                  <Label>Slug</Label>
                  <Input
                    value={data.slug}
                    onChange={(e) => setData("slug", e.target.value)}
                    placeholder="konser-musik-2026"
                  />
                  {errors.slug && <p className="text-sm text-destructive">{errors.slug}</p>}
                </div>

                <div className="md:col-span-12 space-y-2">
                  <Label>Description</Label>
                  <Textarea
                    value={data.description}
                    onChange={(e) => setData("description", e.target.value)}
                    placeholder="Deskripsi singkat event..."
                    className="min-h-[110px]"
                  />
                  {errors.description && <p className="text-sm text-destructive">{errors.description}</p>}
                </div>
              </div>

              <Separator />

              <div className="grid gap-4 md:grid-cols-12">
                <div className="md:col-span-3 space-y-2">
                  <Label>Date *</Label>
                  <Input
                    type="date"
                    value={data.event_date}
                    onChange={(e) => setData("event_date", e.target.value)}
                  />
                  {errors.event_date && <p className="text-sm text-destructive">{errors.event_date}</p>}
                </div>

                <div className="md:col-span-3 space-y-2">
                  <Label>Start Time *</Label>
                  <Input
                    type="time"
                    value={data.start_time}
                    onChange={(e) => setData("start_time", e.target.value)}
                  />
                  {errors.start_time && <p className="text-sm text-destructive">{errors.start_time}</p>}
                </div>

                <div className="md:col-span-3 space-y-2">
                  <Label>End Time</Label>
                  <Input
                    type="time"
                    value={data.end_time}
                    onChange={(e) => setData("end_time", e.target.value)}
                  />
                  {errors.end_time && <p className="text-sm text-destructive">{errors.end_time}</p>}
                </div>

                <div className="md:col-span-3 space-y-2">
                  <Label>Timezone</Label>
                  <Input
                    value={data.timezone}
                    onChange={(e) => setData("timezone", e.target.value)}
                    placeholder="Asia/Jakarta"
                  />
                  {errors.timezone && <p className="text-sm text-destructive">{errors.timezone}</p>}
                </div>
              </div>

              <Separator />

              <div className="grid gap-4 md:grid-cols-12">
                <div className="md:col-span-3 space-y-2">
                  <Label>Location Type *</Label>
                  <Select
                    value={data.location_type}
                    onValueChange={(v) => setData("location_type", v)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="offline">offline</SelectItem>
                      <SelectItem value="online">online</SelectItem>
                      <SelectItem value="hybrid">hybrid</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.location_type && <p className="text-sm text-destructive">{errors.location_type}</p>}
                </div>

                <div className="md:col-span-5 space-y-2">
                  <Label>Venue Name</Label>
                  <Input
                    value={data.venue_name}
                    onChange={(e) => setData("venue_name", e.target.value)}
                    placeholder="Contoh: Istora Senayan"
                  />
                  {errors.venue_name && <p className="text-sm text-destructive">{errors.venue_name}</p>}
                </div>

                <div className="md:col-span-4 space-y-2">
                  <Label>City</Label>
                  <Input
                    value={data.city}
                    onChange={(e) => setData("city", e.target.value)}
                    placeholder="Jakarta"
                  />
                  {errors.city && <p className="text-sm text-destructive">{errors.city}</p>}
                </div>

                <div className="md:col-span-12 space-y-2">
                  <Label>Address</Label>
                  <Input
                    value={data.address}
                    onChange={(e) => setData("address", e.target.value)}
                    placeholder="Alamat lengkap lokasi event"
                  />
                  {errors.address && <p className="text-sm text-destructive">{errors.address}</p>}
                </div>

                <div className="md:col-span-12 space-y-2">
                  <Label>Map URL</Label>
                  <Input
                    value={data.map_url}
                    onChange={(e) => setData("map_url", e.target.value)}
                    placeholder="https://maps.google.com/..."
                  />
                  {errors.map_url && <p className="text-sm text-destructive">{errors.map_url}</p>}
                </div>
              </div>

              <Separator />

              <div className="grid gap-4 md:grid-cols-12">
                <div className="md:col-span-3 space-y-2">
                  <Label>Status *</Label>
                  <Select value={data.status} onValueChange={(v) => setData("status", v)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="draft">draft</SelectItem>
                      <SelectItem value="published">published</SelectItem>
                      <SelectItem value="archived">archived</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.status && <p className="text-sm text-destructive">{errors.status}</p>}
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end gap-2">
            <Button variant="outline" asChild>
              <Link href="/cms/events">Batal</Link>
            </Button>
            <Button type="submit" disabled={processing}>
              {processing ? "Menyimpan..." : "Simpan"}
            </Button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}
