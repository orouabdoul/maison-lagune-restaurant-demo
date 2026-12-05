import qrcode from './vendor/qrcode-generator.js'

/**
 * QR code en SVG (sans dépendance externe), dessiné d'un seul tracé net.
 * color : couleur des modules ; le fond reste transparent.
 */
export function qrSvg(text: string, color = '#151515'): string {
  const qr = qrcode(0, 'M')
  qr.addData(text)
  qr.make()
  const n = qr.getModuleCount()
  let d = ''
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (qr.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" role="img" aria-label="QR code"><path fill="${color}" d="${d}"/></svg>`
}
