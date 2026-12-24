// The controls are artui's custom elements, which need the DOM (HTMLElement), so they are only
// loaded in the browser. Gesso's stylesheets paint them.
import '~/components/ui/button-element'
import '~/components/ui/card-element'
import '~/components/ui/nav-element'
import '~/components/ui/scheme-element'

export default defineNuxtPlugin(() => {})
