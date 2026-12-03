import React, { useState } from "react";
import { Trash2 } from "lucide-react";
import { supabase } from "../lib/supabase";
import { S } from "../styles";
import Sheet from "./Sheet";

/* Permanently deletes the signed-in user's account and all their data,
   via the delete_my_account() database function. */
export default function DeleteAccountSheet({ onClose }) {
  const [typed, setTyped] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const ready = typed.trim().toUpperCase() === "DELETE";

  async function del() {
    if (!ready) return;
    setBusy(true); setError(null);
    const { error } = await supabase.rpc("delete_my_account");
    if (error) { setBusy(false); setError("Couldn't delete the account. Try again, or send feedback."); return; }
    await supabase.auth.signOut();
  }

  return (
    <Sheet
      title="Delete account"
      onClose={onClose}
      footer={
        <button style={{ ...S.primaryBtn, background: "#dc2626", boxShadow: "none", opacity: ready && !busy ? 1 : 0.5 }}
          disabled={!ready || busy} onClick={del}>
          <Trash2 size={17} /> {busy ? "Deleting…" : "Permanently delete"}
        </button>
      }
    >
      <p style={{ fontSize: 14, margin: 0, lineHeight: 1.55 }}>
        This permanently deletes your account and everything in it: fields, hay records, equipment,
        fencing, livestock and projects. It can't be undone.
      </p>
      {error && <div style={S.banner}>{error}</div>}
      <label style={S.field}>
        <span style={S.lbl}>Type DELETE to confirm</span>
        <input style={S.input} value={typed} onChange={(e) => setTyped(e.target.value)} autoCapitalize="characters" />
      </label>
    </Sheet>
  );
}
