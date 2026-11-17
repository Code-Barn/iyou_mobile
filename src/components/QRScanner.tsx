import { useState } from "react"
import { parseDeepLink } from "../types"

interface QRScannerProps {
  onScan: (challenge: string, callbackUrl?: string) => void
  onBack: () => void
}

function QRScanner({ onScan, onBack }: QRScannerProps) {
  const [manualInput, setManualInput] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = manualInput.trim()
    if (!trimmed) return

    const parsed = parseDeepLink(trimmed)
    if (parsed) {
      onScan(parsed.ch, parsed.callback)
    } else {
      onScan(trimmed)
    }
  }

  return (
    <div className="scanner">
      <button className="btn-back" onClick={onBack}>
        &larr; Back
      </button>
      <h2>Scan OIDC Challenge</h2>

      <div className="viewport-placeholder">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 7V5a2 2 0 0 1 2-2h2" />
          <path d="M17 3h2a2 2 0 0 1 2 2v2" />
          <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
          <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
          <circle cx="12" cy="12" r="3" />
        </svg>
        <p>QR scanner placeholder — camera integration in Phase 2</p>
      </div>

      <form onSubmit={handleSubmit} className="manual-form">
        <label>Paste the full iyouAuth URI or challenge string:</label>
        <input
          type="text"
          value={manualInput}
          onChange={(e) => setManualInput(e.target.value)}
          placeholder="iyouauth://?ch=...&callback=..."
        />
        <button type="submit" className="btn-primary" disabled={!manualInput.trim()}>
          Submit
        </button>
      </form>
    </div>
  )
}

export default QRScanner
