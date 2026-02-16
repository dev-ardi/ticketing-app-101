import React from "react"

export default function AdminFooter() {
  return (
    <footer className="border-t px-6 py-4 text-xs text-muted-foreground">
      © {new Date().getFullYear()} Ticketing CMS
    </footer>
  )
}
