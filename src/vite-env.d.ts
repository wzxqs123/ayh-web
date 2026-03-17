/// <reference types="vite/client" />
declare module 'wow.js'
declare module 'prerender-spa-plugin'
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}
