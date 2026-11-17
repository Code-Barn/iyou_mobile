interface SignaturePromptProps {
  challenge: string
  source?: string
  onApprove: () => void
  onReject: () => void
}

function SignaturePrompt({ challenge, source, onApprove, onReject }: SignaturePromptProps) {
  return (
    <div className="prompt-overlay">
      <div className="prompt-modal">
        <div className="prompt-header">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
            <polyline points="10 17 15 12 10 7" />
            <line x1="15" y1="12" x2="3" y2="12" />
          </svg>
          <h2>Signature Requested</h2>
        </div>

        <p className="prompt-source">
          from <strong>iyou_idp</strong>
          {source && <span className="prompt-source-detail"> ({source})</span>}
        </p>

        <div className="prompt-challenge">
          <span className="challenge-label">Challenge:</span>
          <code className="challenge-value">{challenge.slice(0, 48)}{challenge.length > 48 ? "..." : ""}</code>
        </div>

        <div className="prompt-actions">
          <button className="btn-reject" onClick={onReject}>
            Reject
          </button>
          <button className="btn-approve" onClick={onApprove}>
            Approve
          </button>
        </div>
      </div>
    </div>
  )
}

export default SignaturePrompt
