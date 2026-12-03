import React, { useState } from "react";
import { Send } from "lucide-react";
import { supabase } from "../lib/supabase";
import { S } from "../styles";
import Sheet from "./Sheet";

/* "Send feedback" — saves to the feedback table. Read it in the
   Supabase dashboard: Table Editor → feedback. */
export default function FeedbackSheet({ page, onClose }) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [sent, setSent] = useState(false);

  async function send() {
    if (!message.trim()) return;
    setBusy(true); setError(null);
    const { data } = await supabase.auth.getUser();
    const { error } = await supabase.from("feedback").insert({
      message: message.trim(),
      page,
      email: data?.user?.email ?? null,
    });
    setBusy(false);
    if (error) setError("Couldn't send. Check your connection and try again.");
    else setSent(true);
  }

  return (
    <Sheet
      title="Send feedback"
      onClose={onClose}
      footer={!sent && (
        <button style={{ ...S.primaryBtn, opacity: busy || !message.trim() ? 0.6 : 1 }}
          disabled={busy || !message.trim()} onClick={send}>
          <Send size={17} /> {busy ? "Sending…" : "Send"}
        </button>
      )}
    >
      {sent ? (
        <p style={{ fontSize: 15, margin: "4px 0 12px" }}>Thanks. Your feedback was sent.</p>
      ) : (
        <>
          <p style={{ fontSize: 13.5, color: "#64748b", margin: 0, lineHeight: 1.5 }}>
            Found a bug, something confusing, or a feature you'd use? Tell us here.
          </p>
          {error && <div style={S.banner}>{error}</div>}
          <label style={S.field}>
            <span style={S.lbl}>Your feedback</span>
            <textarea style={{ ...S.input, minHeight: 130, resize: "vertical" }} maxLength={4000}
              value={message} onChange={(e) => setMessage(e.target.value)}
              placeholder="What happened, or what would make Fieldbook more useful?" />
          </label>
        </>
      )}
    </Sheet>
  );
}
