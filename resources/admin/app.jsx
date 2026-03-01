import "../js/bootstrap"
import "../css/app.css"

import { createInertiaApp } from "@inertiajs/react"
import { resolvePageComponent } from "laravel-vite-plugin/inertia-helpers"
import { createRoot } from "react-dom/client"
import { route as ziggyRoute } from "ziggy-js"

createInertiaApp({
  resolve: (name) =>
    resolvePageComponent(
      `./Pages/${name}.jsx`,
      import.meta.glob("./Pages/**/*.jsx")
    ),

  setup({ el, App, props }) {
    // 🔥 Inject Ziggy globally
    window.route = (name, params = {}, absolute = false) =>
      ziggyRoute(name, params, absolute, props.initialPage.props.ziggy)

    createRoot(el).render(<App {...props} />)
  },
})