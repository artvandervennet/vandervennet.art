// data-scheme on <html>: light, dark, or "auto" to follow the visitor's system. The server sends
// "auto", the script in <head> (nuxt.config.ts) puts a remembered choice in its place before
// the first paint, and <artui-scheme> in the header changes it from then on. Only the server
// says it: in the browser Nuxt writes the head's attributes again as it hydrates, which would
// put "auto" back over the remembered choice.
export default defineNuxtPlugin(() => {
  useHead({ htmlAttrs: { 'data-scheme': 'auto' } })
})
