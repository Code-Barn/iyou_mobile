interface VaultStatusProps {
  did: string
  onOpenScanner: () => void
}

function VaultStatus({ did, onOpenScanner }: VaultStatusProps) {
  return (
    <div className="vault">
      <div className="vault-icon">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      </div>
      <h1>iyou Vault</h1>
      <div className="did-card">
        <span className="did-label">Active DID</span>
        <span className="did-value">{did}</span>
      </div>
      <p className="status-ok">Secure Enclave Ready</p>
      <button className="btn-primary" onClick={onOpenScanner}>
        Open Scanner
      </button>
    </div>
  )
}

export default VaultStatus
