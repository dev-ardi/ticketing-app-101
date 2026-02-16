import React from "react"
import { Head } from "@inertiajs/react"

import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import AppSidebar from "@admin/components/AppSidebar"
import AdminHeader from "@admin/components/AdminHeader"
import AdminFooter from "@admin/components/AdminFooter"

export default function AdminLayout({ title = "CMS", children }) {
  return (
    <SidebarProvider defaultOpen>
      {title ? <Head title={title} /> : null}

      <AppSidebar />

      <SidebarInset>
        <AdminHeader title={title} />

        <main className="flex-1 p-6">
          {children}
        </main>

        <AdminFooter />
      </SidebarInset>
    </SidebarProvider>
  )
}
