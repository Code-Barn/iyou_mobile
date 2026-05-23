import { useState, useEffect } from "react"
import { invoke } from "@tauri-apps/api/core"
import { onOpenUrl } from "@tauri-apps/plugin-deep-link"
import type { AppView, ChallengeData } from "./types"
import { parseDeepLink } from "./types"
import VaultStatus from "./components/VaultStatus"
import QRScanner from "./components/QRScanner"
import SignaturePrompt from "./components/SignaturePrompt"
import SuccessScreen from "./components/SuccessScreen"
import "./App.css"

const HARDCODED_DID = "did:web:iyou.id:users:alice"

function App() {
  const [view, setView] = useState<AppView>("vault")
  const [challenge, setChallenge] = useState<ChallengeData | null>(null)
  const [signing, setSigning] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let unlisten: () => void
    ;(async () => {
      unlisten = await onOpenUrl((urls: string[]) => {
        const parsed = parseDeepLink(urls[0])
        if (parsed) {
          setError(null)
          setChallenge({
            challengeString: parsed.ch,
            source: "deep-link",
            callbackUrl: parsed.callback,
          })
          setView("prompt")
        }
      })
    })()
    return () => {
      if (unlisten) unlisten()
    }
  }, [])

  const handleScan = (challengeString: string, callbackUrl?: string) => {
    setError(null)
    setChallenge({ challengeString, source: "qr-scanner", callbackUrl })
    setView("prompt")
  }

  const handleApprove = async () => {
    if (!challenge) return
    setSigning(true)
    setError(null)

    try {
      const vp = await invoke<string>("sign_auth_challenge", {
        challengeString: challenge.challengeString,
      })

      if (!challenge.callbackUrl) {
        throw new Error("No callback URL available — cannot POST signed VP")
      }

      const response = await fetch(challenge.callbackUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          verifiable_presentation: vp,
          challenge: challenge.challengeString,
        }),
      })

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`)
      }

      const result = await response.json()

      if (result.solved === true) {
        setSigning(false)
        setChallenge(null)
        setView("success")
      } else {
        throw new Error(result.error || "Server rejected signature")
      }
    } catch (err) {
      console.error("Signing loop failed:", err)
      setError(err instanceof Error ? err.message : String(err))
      setSigning(false)
    }
  }

  const handleReject = () => {
    setChallenge(null)
    setView("vault")
  }

  const handleDone = () => {
    setView("vault")
  }

  return (
    <div className="app">
      {view === "vault" && (
        <VaultStatus did={HARDCODED_DID} onOpenScanner={() => setView("scanner")} />
      )}

      {view === "scanner" && (
        <QRScanner onScan={handleScan} onBack={() => setView("vault")} />
      )}

      {view === "prompt" && challenge && (
        <SignaturePrompt
          challenge={challenge.challengeString}
          source={challenge.source}
          onApprove={handleApprove}
          onReject={handleReject}
        />
      )}

      {view === "success" && (
        <SuccessScreen onDone={handleDone} />
      )}

      {signing && <div className="loading-bar">Signing...</div>}

      {error && (
        <div className="error-bar">
          {error}
          <button onClick={() => setError(null)}>Dismiss</button>
        </div>
      )}
    </div>
  )
}

export default App
