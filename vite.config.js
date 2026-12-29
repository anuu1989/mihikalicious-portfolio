import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import site from './src/data/site.js'

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Fills index.html from src/data/site.js, so metadata is in the page before React runs
const siteHtml = () => ({
  name: 'site-html',
  transformIndexHtml(html) {
    const values = {
      language: site.language,
      url: site.url,
      name: site.name,
      title: site.meta.title,
      description: site.meta.description,
      background: site.colors.background
    }
    const tags = [
      {
        tag: 'style',
        children: `:root{${Object.entries(site.colors).map(([key, value]) => `--${key}:${value}`).join(';')}}`,
        injectTo: 'head'
      }
    ]
    const id = site.meta.googleAnalyticsId
    if (id) {
      tags.push(
        {
          tag: 'script',
          attrs: { async: true, src: `https://www.googletagmanager.com/gtag/js?id=${id}` },
          injectTo: 'head'
        },
        {
          tag: 'script',
          children: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}',{page_path:window.location.pathname});`,
          injectTo: 'head'
        }
      )
    }
    return { html: html.replace(/\{\{(\w+)\}\}/g, (_, key) => escapeHtml(values[key])), tags }
  }
})

// Name, colours and icons used when someone adds the site to their phone's home screen
const siteManifest = () => {
  const manifest = JSON.stringify({
    name: site.name,
    short_name: site.name,
    description: site.meta.description,
    start_url: '/',
    display: 'browser',
    background_color: site.colors.background,
    theme_color: site.colors.background,
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
    ]
  })
  return {
    name: 'site-manifest',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'site.webmanifest', source: manifest })
    },
    configureServer(server) {
      server.middlewares.use('/site.webmanifest', (_req, res) => {
        res.setHeader('Content-Type', 'application/manifest+json')
        res.end(manifest)
      })
    }
  }
}

export default defineConfig({
  plugins: [react(), siteHtml(), siteManifest()],
  base: '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    // Vite's newer default drops iPhones and iPads below iOS 16.4
    target: ['es2020', 'chrome87', 'edge88', 'firefox78', 'safari14'],
    rolldownOptions: {
      output: {
        // React changes less often than the site, so browsers can keep it cached
        codeSplitting: {
          groups: [
            { name: 'vendor', test: /node_modules\/(react|react-dom|scheduler)\// },
            { name: 'icons', test: /node_modules\/react-icons\// }
          ]
        }
      }
    }
  }
})
