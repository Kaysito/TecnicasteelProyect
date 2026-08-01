import { useEffect, useRef, useState } from 'react'
import { Html5Qrcode } from 'html5-qrcode'
import { Camera, X } from 'lucide-react'

const QrScanner = ({ onScanSuccess, onScanError, onClose }) => {
  const [isScanning, setIsScanning] = useState(false)
  const html5QrCodeRef = useRef(null)

  useEffect(() => {
    if (isScanning) initializeScanner()
    return () => { if (html5QrCodeRef.current) stopScanner() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isScanning])

  const initializeScanner = async () => {
    try {
      html5QrCodeRef.current = new Html5Qrcode('qr-reader')
      await html5QrCodeRef.current.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 250, height: 250 }, aspectRatio: 1.0 },
        (decodedText) => { onScanSuccess(decodedText); stopScanner(); setIsScanning(false) },
        (errorMessage) => { if (onScanError) onScanError(errorMessage) }
      )
    } catch (error) {
      if (onScanError) onScanError(error)
    }
  }

  const stopScanner = async () => {
    if (html5QrCodeRef.current) {
      try { await html5QrCodeRef.current.stop() } catch (error) {}
    }
  }

  return (
    <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 max-w-lg w-full overflow-hidden rounded-2xl shadow-2xl">
        <div className="bg-orange-500 text-white px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Camera className="w-6 h-6" />
            <h3 className="text-xl font-bold">Escanear Código QR</h3>
          </div>
          <button onClick={onClose} className="hover:bg-white/20 rounded-lg p-2 transition"><X className="w-6 h-6" /></button>
        </div>
        <div className="p-6">
          {!isScanning ? (
            <div className="text-center py-12">
              <Camera className="w-20 h-20 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-300 mb-6">Presiona el botón para iniciar el escaneo</p>
              <button onClick={() => setIsScanning(true)} className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg transition">Iniciar Cámara</button>
            </div>
          ) : (
            <div>
              <div id="qr-reader" className="rounded-lg overflow-hidden"></div>
              <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-4">Apunta la cámara hacia el código QR</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default QrScanner
