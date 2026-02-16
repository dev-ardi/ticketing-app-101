import React from "react"
import AdminLayout from "@admin/layouts/AdminLayout"

export default function Dashboard() {
  return (
    <AdminLayout title="Dashboard">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Selamat datang di CMS.
        </p>
      </div>
    </AdminLayout>
  )
}
