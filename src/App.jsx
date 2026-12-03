import React, { useEffect, useState } from "react";
import { Tractor, AlertTriangle, LogOut, Menu, Newspaper, MessageSquare, Shield, Trash2 } from "lucide-react";
import { supabase } from "./lib/supabase";
import { TABS } from "./config";
import { S, css, PAGE_BG } from "./styles";
import { useTable } from "./hooks/useTable";
import AuthScreen from "./components/AuthScreen";
import BottomNav from "./components/BottomNav";
import ListPage from "./components/ListPage";
import ProjectsPage from "./components/ProjectsPage";
import FieldsPage from "./components/FieldsPage";
import MarketsPage from "./components/MarketsPage";
import NewsPage from "./components/NewsPage";
import WelcomeScreen from "./components/WelcomeScreen";
import PrivacyPolicy from "./components/PrivacyPolicy";
import FeedbackSheet from "./components/FeedbackSheet";
import DeleteAccountSheet from "./components/DeleteAccountSheet";

// Remembers "in the middle of a password reset" across a page refresh.
const RECOVERY_KEY = "fb_recovering";
function readRecovery() {
  try { return sessionStorage.getItem(RECOVERY_KEY) === "1"; } catch { return false; }
}
function writeRecovery(on) {
  try { on ? sessionStorage.setItem(RECOVERY_KEY, "1") : sessionStorage.removeItem(RECOVERY_KEY); } catch {}
}

export default function App() {
  const [session, setSession] = useState(undefined); // undefined = still checking
  // True after the user opens a password-reset email link: show the
  // "set a new password" screen before letting them into the app.
  const [recovering, setRecoveringState] = useState(readRecovery);
  const setRecovering = (on) => { writeRecovery(on); setRecoveringState(on); };

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((event, s) => {
      if (event === "PASSWORD_RECOVERY") setRecovering(true);
      if (event === "SIGNED_OUT") setRecovering(false);
      setSession(s);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  return (
    <>
      <style>{css}</style>
      <WelcomeScreen />
      {session === undefined ? (
        <div style={S.authStage}>
          <div style={{ color: "#64748b" }}>Loading…</div>
        </div>
      ) : recovering ? (
        <AuthScreen initialMode="reset" onPasswordUpdated={() => setRecovering(false)} />
      ) : !session ? (
        <AuthScreen />
      ) : (
        <MainApp key={session.user.id} />
      )}
    </>
  );
}

function MainApp() {
  const [active, setActive] = useState("vehicles");
  const [menuOpen, setMenuOpen] = useState(false);
  const [overlay, setOverlay] = useState(null); // "feedback" | "privacy" | "delete"
  const openOverlay = (name) => { setOverlay(name); setMenuOpen(false); };

  const vehicles = useTable("vehicles");
  const fencing = useTable("fencing");
  const livestock = useTable("livestock");
  const projects = useTable("projects");
  const fields = useTable("fields");

  const listTables = { vehicles, fencing, livestock, projects };
  const tab = TABS.find((t) => t.id === active);
  const pageLabel = active === "news" ? "Ag News" : tab?.label;
  const saveErr = [vehicles, fencing, livestock, projects, fields].find((t) => t.error)?.error;

  const openCount = (id) =>
    listTables[id] ? listTables[id].rows.filter((r) => r.status !== "done").length : 0;

  return (
    <div style={S.stage}>
      <div style={S.phone}>
        <header style={S.header}>
          <div style={S.headRow}>
            <div style={S.logo}><Tractor size={18} strokeWidth={2.4} /></div>
            <div>
              <div style={S.brand}>FIELDBOOK <span style={BETA}>BETA</span></div>
              <div style={S.brandSub}>{pageLabel}</div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {saveErr && (
              <span style={S.saveErr} title={saveErr}>
                <AlertTriangle size={12} /> save failed
              </span>
            )}
            <div style={S.menuWrap}>
              <button style={S.headBtn} title="Menu" onClick={() => setMenuOpen((o) => !o)}>
                <Menu size={18} />
              </button>
              {menuOpen && (
                <div style={S.menuPanel}>
                  <button style={S.menuItem} onClick={() => { setActive("news"); setMenuOpen(false); }}>
                    <Newspaper size={16} color="#16a34a" /> Ag News
                  </button>
                  <button style={S.menuItem} onClick={() => openOverlay("feedback")}>
                    <MessageSquare size={16} color="#16a34a" /> Send feedback
                  </button>
                  <button style={S.menuItem} onClick={() => openOverlay("privacy")}>
                    <Shield size={16} color="#64748b" /> Privacy policy
                  </button>
                  <button style={S.menuItem} onClick={() => openOverlay("delete")}>
                    <Trash2 size={16} color="#dc2626" /> Delete account
                  </button>
                  <button style={S.menuItem} onClick={() => supabase.auth.signOut()}>
                    <LogOut size={16} color="#64748b" /> Sign out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <div style={{ ...S.scroll, ...(PAGE_BG[active] || {}) }} key={active} className="fb-fade" onClick={() => menuOpen && setMenuOpen(false)}>
          {active === "news" ? (
            <NewsPage />
          ) : active === "markets" ? (
            <MarketsPage />
          ) : active === "fields" ? (
            <FieldsPage fields={fields} />
          ) : active === "projects" ? (
            <ProjectsPage table={projects} />
          ) : (
            <ListPage tab={tab} table={listTables[active]} />
          )}
        </div>

        <BottomNav active={active} setActive={setActive} openCount={openCount} />

        {overlay === "feedback" && <FeedbackSheet page={active} onClose={() => setOverlay(null)} />}
        {overlay === "delete" && <DeleteAccountSheet onClose={() => setOverlay(null)} />}
        {overlay === "privacy" && <PrivacyPolicy onClose={() => setOverlay(null)} />}
      </div>
    </div>
  );
}

const BETA = { fontSize: 9, fontWeight: 700, letterSpacing: 0.8, color: "#16a34a", border: "1.5px solid #16a34a", borderRadius: 6, padding: "1px 5px", marginLeft: 4, verticalAlign: "middle" };
