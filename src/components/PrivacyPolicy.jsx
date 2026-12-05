import React from "react";
import { X } from "lucide-react";

/* Plain-language privacy policy. Full-screen overlay so it works
   both on the sign-in screen and inside the app. */
export default function PrivacyPolicy({ onClose }) {
  const P = {
    bg: { position: "fixed", inset: 0, zIndex: 5000, background: "rgba(15,23,42,.55)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 },
    card: { background: "#fff", color: "#0f172a", width: "100%", maxWidth: 520, maxHeight: "88dvh", overflowY: "auto", borderRadius: 18, padding: "22px 22px 26px", fontSize: 14, lineHeight: 1.6, boxShadow: "0 30px 80px rgba(0,0,0,.4)" },
    head: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 },
    h1: { fontSize: 20, fontWeight: 700, margin: 0 },
    h2: { fontSize: 15, fontWeight: 700, margin: "18px 0 4px" },
    date: { fontSize: 12, color: "#64748b", margin: "0 0 8px" },
    close: { color: "#64748b", padding: 4 },
    ul: { margin: "4px 0", paddingLeft: 20 },
  };

  return (
    <div style={P.bg} onClick={onClose}>
      <div style={P.card} onClick={(e) => e.stopPropagation()}>
        <div style={P.head}>
          <h1 style={P.h1}>Privacy Policy</h1>
          <button type="button" style={P.close} onClick={onClose} aria-label="Close"><X size={20} /></button>
        </div>
        <p style={P.date}>Last updated December 5, 2026</p>

        <p>Fieldbook is an independent beta app for farm and build management. This page explains what it stores and what it does with it.</p>

        <h2 style={P.h2}>What we collect</h2>
        <ul style={P.ul}>
          <li>Your email address and a securely hashed password, to run your account.</li>
          <li>The farm records you enter: fields and boundaries you draw, hay cuttings, equipment, fencing, livestock and project notes.</li>
          <li>Any feedback you send through the app.</li>
          <li>If you subscribe to the newsletter, your email address, used only to send it.</li>
        </ul>

        <h2 style={P.h2}>How it's used</h2>
        <p>Only to run Fieldbook for you. Your records are visible to your account alone. The database enforces this, so other users can't read them. We don't sell your data, share it with advertisers, or use it for ads.</p>

        <h2 style={P.h2}>Services we rely on</h2>
        <p>Data is stored with Supabase (database and sign-in). Weather and market prices come from outside data providers. Those requests don't include your farm records.</p>

        <h2 style={P.h2}>Deleting your account</h2>
        <p>Open the menu (☰) and choose <b>Delete account</b>. That permanently removes your account and every record tied to it.</p>

        <h2 style={P.h2}>Beta</h2>
        <p>Fieldbook is still in beta, so features may change. Keep your own copy of anything critical.</p>

        <h2 style={P.h2}>Questions</h2>
        <p>Use <b>Send feedback</b> in the app menu.</p>
      </div>
    </div>
  );
}
