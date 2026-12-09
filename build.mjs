/**
 * Build the browser half of the plugin into a Harness client bundle.
 *
 * The Harness web client loads `dsh.client` bundles as lazy CommonJS factories
 * registered on `window.__ModuleLoader__`, and it supplies React, the renderer
 * and the primitive kit from its own module table. Everything else (the vendored
 * menu, its CSS modules) is bundled here; the CSS is emitted as a `<style>` the
 * factory installs before the plugin runs.
 */
import { build } from 'esbuild'
import { writeFileSync } from 'node:fs'

const ID = 'dsh-model-list-layered'

const result = await build({
  entryPoints: ['src/client/index.ts'],
  bundle: true,
  format: 'cjs',
  platform: 'browser',
  target: 'es2022',
  jsx: 'automatic',
  write: false,
  outdir: 'out',
  loader: { '.module.css': 'local-css' },
  // The browser cannot resolve packages: the loader's module table provides
  // exactly these, and they must stay `require()` calls.
  external: [
    'react',
    'react/jsx-runtime',
    'react-dom',
    'react-dom/client',
    '@deepseek-ai/*',
  ],
  logLevel: 'warning',
})

const js = result.outputFiles.find(file => file.path.endsWith('.js'))
const css = result.outputFiles.find(file => file.path.endsWith('.css'))
if (js === undefined) throw new Error('esbuild produced no JS output')

const style = css?.text ?? ''
const factory = js.text

const bundle = `/* ${ID} — built by build.mjs; edit src/client instead. */
(() => {
  const STYLE_ID = '${ID}/style'
  if (typeof document !== 'undefined' && document.getElementById(STYLE_ID) === null) {
    const style = document.createElement('style')
    style.id = STYLE_ID
    style.textContent = ${JSON.stringify(style)}
    document.head.appendChild(style)
  }
  window.__ModuleLoader__.load({
    id: ${JSON.stringify(ID)},
    factory: (require) => {
      var module = { exports: {} }
      var exports = module.exports
${factory}
      return module.exports
    },
  })
})()
`

writeFileSync('client.js', bundle)
console.log(`client.js written (${bundle.length} bytes, css ${style.length} bytes)`)
