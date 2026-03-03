import React from "react"
import { useForm, router, usePage } from "@inertiajs/react"

import AdminLayout from "@admin/layouts/AdminLayout"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function EditTicketType() {
  const { event, ticketType } = usePage().props

  const { data, setData, put, processing, errors } = useForm({
    name: ticketType?.name ?? "",
    description: ticketType?.description ?? "",
    price: ticketType?.price ?? "0.00",
    currency: ticketType?.currency ?? "IDR",
    quota: ticketType?.quota ?? 0,
    max_per_order: ticketType?.max_per_order ?? 10,
    sale_start_at: ticketType?.sale_start_at ?? "",
    sale_end_at: ticketType?.sale_end_at ?? "",
    is_active: ticketType?.is_active ?? true,
  })

  const submit = (e) => {
    e.preventDefault()

    put(
      route("cms.events.ticket-types.update", [
        event.id,
        ticketType.id,
      ]),
      {
        onSuccess: () => {
          router.visit(
            route("cms.events.ticket-types.index", event.id)
          )
        },
      }
    )
  }

  return (
    <AdminLayout title="Edit Ticket Type">
      <div className="space-y-6 max-w-4xl">

        {/* EVENT SUMMARY */}
        <Card>
          <CardHeader>
            <CardTitle>{event.title}</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Editing: {ticketType.name}
          </CardContent>
        </Card>

        <form onSubmit={submit} className="space-y-6">

          {/* BASIC INFO */}
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">

              <div>
                <Label>Name</Label>
                <Input
                  value={data.name}
                  onChange={(e) => setData("name", e.target.value)}
                />
                {errors.name && (
                  <p className="text-sm text-red-500">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <Label>Description</Label>
                <Textarea
                  value={data.description}
                  onChange={(e) =>
                    setData("description", e.target.value)
                  }
                />
              </div>

            </CardContent>
          </Card>

          {/* PRICING */}
          <Card>
            <CardHeader>
              <CardTitle>Pricing</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">

              <div>
                <Label>Price</Label>
                <Input
                  type="number"
                  min="0"
                  step="0.01"
                  value={data.price}
                  onChange={(e) =>
                    setData("price", e.target.value)
                  }
                />
                {errors.price && (
                  <p className="text-sm text-red-500">
                    {errors.price}
                  </p>
                )}
              </div>

              <div>
                <Label>Currency</Label>
                <Input
                  value={data.currency}
                  onChange={(e) =>
                    setData("currency", e.target.value)
                  }
                />
              </div>

            </CardContent>
          </Card>

          {/* QUOTA */}
          <Card>
            <CardHeader>
              <CardTitle>Quota & Limit</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">

              <div>
                <Label>Quota</Label>
                <Input
                  type="number"
                  min="0"
                  value={data.quota}
                  onChange={(e) =>
                    setData("quota", e.target.value)
                  }
                />
                {errors.quota && (
                  <p className="text-sm text-red-500">
                    {errors.quota}
                  </p>
                )}
              </div>

              <div>
                <Label>Max Per Order</Label>
                <Input
                  type="number"
                  min="1"
                  value={data.max_per_order}
                  onChange={(e) =>
                    setData("max_per_order", e.target.value)
                  }
                />
              </div>

            </CardContent>
          </Card>

          {/* SALE WINDOW */}
          <Card>
            <CardHeader>
              <CardTitle>Sale Window</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">

              <div>
                <Label>Sale Start</Label>
                <Input
                  type="datetime-local"
                  value={data.sale_start_at ?? ""}
                  onChange={(e) =>
                    setData("sale_start_at", e.target.value)
                  }
                />
              </div>

              <div>
                <Label>Sale End</Label>
                <Input
                  type="datetime-local"
                  value={data.sale_end_at ?? ""}
                  onChange={(e) =>
                    setData("sale_end_at", e.target.value)
                  }
                />
                {errors.sale_end_at && (
                  <p className="text-sm text-red-500">
                    {errors.sale_end_at}
                  </p>
                )}
              </div>

            </CardContent>
          </Card>

          {/* STATUS */}
          <Card>
            <CardHeader>
              <CardTitle>Status</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-between">

              <div>
                <Label>Active</Label>
                <p className="text-sm text-muted-foreground">
                  Ticket dapat dibeli jika aktif
                </p>
              </div>

              <Switch
                checked={data.is_active}
                onCheckedChange={(value) =>
                  setData("is_active", value)
                }
              />

            </CardContent>
          </Card>

          {/* ACTIONS */}
          <div className="flex gap-3">
            <Button type="submit" disabled={processing}>
              Update Ticket Type
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={() =>
                router.visit(
                  route("cms.events.ticket-types.index", event.id)
                )
              }
            >
              Cancel
            </Button>
          </div>

        </form>
      </div>
    </AdminLayout>
  )
}