import { useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Access } from "./useKdpAccess";

const card = "bg-[#0E1628] border border-[#2C4A73] rounded-2xl p-6 mb-8 text-center";
const button = "w-full py-4 rounded-xl font-extrabold text-[15px] tracking-wide text-white bg-[#DD5013] hover:bg-[#DD5013]/90 disabled:opacity-50 transition-colors";

export function KdpSignIn({ access, email }: { access: Exclude<Access, "member">; email: string }) {
  const [address, setAddress] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  // Supabase puts the reason in the address bar when a link is old or already used.
  const [linkFailed] = useState(() => window.location.hash.includes("error_code="));

  const send = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    const { error } = await supabase.auth.signInWithOtp({
      email: address.trim(),
      options: { emailRedirectTo: `${window.location.origin}/kdp-copilot` },
    });
    setStatus(error ? "failed" : "sent");
  };

  if (access === "checking") {
    return <div className={card} role="status">Checking your sign-in...</div>;
  }

  if (access === "problem") {
    return (
      <div className={card}>
        <p className="text-[16px] text-white/85 mb-4">We couldn't check your sign-in. Please try again.</p>
        <button type="button" className={button} onClick={() => window.location.reload()}>Try again</button>
      </div>
    );
  }

  if (access === "notMember") {
    return (
      <div className={card}>
        <p className="text-[16px] text-white/85 mb-4 leading-relaxed">
          {email} is not on the member list. Sign out and use the email you joined with.
        </p>
        <button type="button" className={button} onClick={() => void supabase.auth.signOut({ scope: "local" })}>
          Sign out
        </button>
        <a href="https://whop.com/kdp-copilot" className="mt-4 inline-block text-[14px] underline text-white/70 hover:text-white">
          Not a member yet? Join on Whop
        </a>
      </div>
    );
  }

  return (
    <div className={card}>
      <h2 className="text-[18px] font-extrabold mb-2">Members, sign in</h2>
      {status === "sent" ? (
        <p className="text-[16px] text-white/85 leading-relaxed" role="status">
          Check your email for the sign-in link. Open it on the device where you want to use the tool.
        </p>
      ) : (
        <form onSubmit={send}>
          <p className="text-[15px] text-white/70 mb-4 leading-relaxed">
            {linkFailed ? "That link has expired or was already used. Send a new one." : "Enter the email you joined with. We'll send you a sign-in link."}
          </p>
          <label htmlFor="kdp-email" className="sr-only">Email</label>
          <input
            id="kdp-email"
            type="email"
            required
            autoComplete="email"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="you@example.com"
            className="w-full bg-[#0A0F1A] border border-[#2C4A73] focus:border-[#447BBE] focus:outline-none rounded-[10px] px-4 py-3 mb-3 text-[16px] text-white placeholder:text-white/50"
          />
          <button type="submit" className={button} disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Email me a sign-in link"}
          </button>
          {status === "failed" && (
            <p className="mt-3 text-[14px] text-[#E9E4A6]" role="alert">We couldn't send the link. Wait a minute and try again.</p>
          )}
        </form>
      )}
      <a href="https://whop.com/kdp-copilot" className="mt-4 inline-block text-[14px] underline text-white/70 hover:text-white">
        Not a member yet? Join on Whop
      </a>
    </div>
  );
}
