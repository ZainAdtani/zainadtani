import { useCallback, useEffect, useRef, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

/** Members sign in by emailed link. The server decides who is a member; this only mirrors it. */
export type Access = "checking" | "signedOut" | "member" | "notMember" | "problem";

export function callWritingAssistant(token: string, body: unknown): Promise<Response> {
  const anonKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  return fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/claude-proxy`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}`, apikey: anonKey },
    body: JSON.stringify(body),
  });
}

export function useKdpAccess() {
  const [access, setAccess] = useState<Access>("checking");
  const [email, setEmail] = useState("");
  const checkedUser = useRef<string | null>(null);

  const check = useCallback(async (session: Session | null) => {
    if (!session) {
      checkedUser.current = null;
      setAccess("signedOut");
      return;
    }
    // Supabase repeats the sign-in event when the tab regains focus.
    if (checkedUser.current === session.user.id) return;
    checkedUser.current = session.user.id;
    setEmail(session.user.email ?? "");
    try {
      const res = await callWritingAssistant(session.access_token, { check: true });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.member === true) setAccess("member");
      else if (res.status === 403) setAccess("notMember");
      else if (res.status === 401) await supabase.auth.signOut({ scope: "local" });
      else setAccess("problem");
    } catch {
      setAccess("problem");
    }
  }, []);

  useEffect(() => {
    // Deferred: calling Supabase from inside this callback can deadlock it.
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setTimeout(() => void check(session), 0);
    });
    return () => data.subscription.unsubscribe();
  }, [check]);

  return { access, setAccess, email };
}
