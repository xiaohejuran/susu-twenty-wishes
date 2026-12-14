import {build} from 'esbuild-wasm'
import fs from 'node:fs'
fs.cpSync('public','dist',{recursive:true})
await build({entryPoints:['main.jsx'],bundle:true,format:'iife',target:'es2019',minify:true,external:['./art/*'],outfile:'dist/app.js',define:{'process.env.NODE_ENV':'"production"'}})
fs.writeFileSync('dist/index.html',fs.readFileSync('index.html','utf8').replace('<script type="module" src="/main.jsx"></script>','<script src="./app.js"></script>').replace('</head>','<link rel="stylesheet" href="./app.css"></head>'))
