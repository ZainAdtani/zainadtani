/**
 * Conversation history for the website chat.
 *
 * The visitor's browser holds the conversation, so nothing it sends about earlier
 * assistant replies can be believed on its word. After each reply the server signs
 * the transcript it actually produced. On the next message the earlier turns are used
 * only when that signature matches. Otherwise every assistant turn is dropped and only
 * the visitor's own messages go to the model.
 */

export const MAX_MESSAGES = 20;
export const MAX_CHARS = 2000;
const MAX_TOKEN_CHARS = 100;

export type ChatMessage = { role: "user" | "assistant"; content: string };

/** Shape, role and length checks. The last message must be the visitor's new one. */
export function sanitizeMessages(input: unknown): ChatMessage[] | null {
  if (!Array.isArray(input) || input.length === 0 || input.length > MAX_MESSAGES) return null;
  const out: ChatMessage[] = [];
  for (const item of input) {
    if (!item || typeof item !== "object") return null;
    const role = (item as { role?: unknown }).role;
    const content = (item as { content?: unknown }).content;
    if (role !== "user" && role !== "assistant") return null;
    if (typeof content !== "string") return null;
    const trimmed = content.trim();
    if (!trimmed || trimmed.length > MAX_CHARS) return null;
    out.push({ role, content: trimmed });
  }
  if (out[out.length - 1]?.role !== "user") return null;
  return out;
}

function toBase64Url(bytes: Uint8Array): string {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/** Signature over one exact transcript. */
export async function signHistory(messages: ChatMessage[], secret: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const payload = JSON.stringify(["zain-chat-history-v1", messages.map((m) => [m.role, m.content])]);
  return toBase64Url(new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(payload))));
}

function sameText(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/**
 * The messages that may go to the model. Earlier turns are kept whole only when the
 * server signed exactly that transcript. Anything else loses its assistant turns.
 */
export async function trustedMessages(
  messages: ChatMessage[],
  token: unknown,
  secret: string | undefined,
): Promise<ChatMessage[]> {
  const history = messages.slice(0, -1);
  if (history.length === 0) return messages;
  if (secret && typeof token === "string" && token.length > 0 && token.length <= MAX_TOKEN_CHARS) {
    if (sameText(token, await signHistory(history, secret))) return messages;
  }
  return messages.filter((m) => m.role === "user");
}

/** Token for the transcript including the reply just produced, or null when it can't be reused. */
export async function tokenForReply(
  sent: ChatMessage[],
  reply: string,
  secret: string | undefined,
): Promise<string | null> {
  const content = reply.trim();
  if (!secret || !content || content.length > MAX_CHARS) return null;
  return signHistory([...sent, { role: "assistant", content }], secret);
}
