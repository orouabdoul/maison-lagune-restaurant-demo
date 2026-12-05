// Types minimalistes pour qrcode-generator (Kazuhiko Arase, licence MIT), intégré dans le projet.
type QRCodeInstance = {
  addData: (data: string, mode?: 'Numeric' | 'Alphanumeric' | 'Byte' | 'Kanji') => void
  make: () => void
  getModuleCount: () => number
  isDark: (row: number, col: number) => boolean
}
declare const qrcode: (typeNumber: number, errorCorrectionLevel: 'L' | 'M' | 'Q' | 'H') => QRCodeInstance
export default qrcode
