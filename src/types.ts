export type AppView = "vault" | "scanner" | "prompt" | "success"

export interface ChallengeData {
  challengeString: string
  source?: string
  callbackUrl?: string
}

export interface DeepLinkParams {
  ch: string
  callback: string
}

export function parseDeepLink(raw: string): DeepLinkParams | null {
  try {
    const u = new URL(raw)
    const ch = u.searchParams.get("ch")
    const callback = u.searchParams.get("callback")
    if (!ch || !callback) return null
    return { ch, callback }
  } catch {
    return null
  }
}
