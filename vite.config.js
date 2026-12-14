import {defineConfig} from 'vite'
export default defineConfig({
 base:'./',
 build:{target:'es2019',modulePreload:false,rollupOptions:{output:{inlineDynamicImports:true}}},
 plugins:[{name:'offline-entry',transformIndexHtml:{order:'post',handler:html=>html.replace(/type="module" crossorigin/g,'defer').replace('rel="stylesheet" crossorigin','rel="stylesheet"')}}]
})
