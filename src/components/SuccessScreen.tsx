interface SuccessScreenProps {
  onDone: () => void
}

function SuccessScreen({ onDone }: SuccessScreenProps) {
  return (
    <div className="success">
      <div className="success-icon">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <path d="M8 12l2 2 4-4" />
        </svg>
      </div>
      <h2>Authentication Successful</h2>
      <p>You can now return to your browser.</p>
      <button className="btn-primary" onClick={onDone}>
        Done
      </button>
    </div>
  )
}

export default SuccessScreen
