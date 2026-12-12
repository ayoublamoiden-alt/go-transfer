<div style={{ background: GRAD, padding: "14px 12px 14px", borderRadius: "0 0 24px 24px", color: "white", position: "relative", overflow: "hidden" }}>
  {/* السطر 1 - اللوغو + العلم + الأزرار */}
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, flexWrap: "wrap" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0, flex: 1 }}>
      <div style={{ minWidth: 0 }}>
        <b style={{ fontSize: 20, display: "block", lineHeight: 1, whiteSpace: "nowrap" }}>GO TRANSFER</b>
        <span style={{ fontSize: 9, letterSpacing: 0.3, color: "#FFD88A", fontWeight: 800, whiteSpace: "nowrap", display: "block", marginTop: 3 }}>{SLOGAN[lang]}</span>
      </div>
      <div style={{ position: "relative", flexShrink: 0 }}>
        <button onClick={()=>setShowLangMenu(!showLangMenu)} style={{ background: "white", border: 0, borderRadius: 20, padding: "5px 6px", display: "flex", alignItems: "center", gap: 4, cursor: "pointer" }}>
          <Flag code={lang} size={24} />
          <span style={{ fontSize: 10, color: "#0A0F1E", fontWeight: 900 }}>▼</span>
        </button>
        {showLangMenu && (
          <div style={{ position: "absolute", top: 40, left: 0, background: "white", borderRadius: 16, boxShadow: "0 12px 30px rgba(0,0,0,0.3)", overflow: "hidden", zIndex: 999, minWidth: 170, padding: "6px 0" }}>
            {LANG_LIST.map(l => (
              <button key={l.code} onClick={()=>{ setLang(l.code); setShowLangMenu(false); }} style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "11px 14px", border: 0, background: lang===l.code ? CREAM : "white", cursor: "pointer", textAlign: "left" }}>
                <Flag code={l.code} size={30} />
                <span style={{ fontSize: 16, fontWeight: 700, color: "#333" }}>{l.label}</span>
                {lang===l.code && <span style={{ marginLeft: "auto", color: TEAL, fontWeight: 900 }}>✓</span>}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>

    <div style={{ display: "flex", gap: 6, alignItems: "center", flexShrink: 0 }}>
      <button onClick={()=>setMode("client")} style={{ padding: "6px 8px", borderRadius: 12, border: 0, background: mode==="client" ? "rgba(255,255,255,0.35)" : "transparent", cursor: "pointer" }}>
        <ClientIcon active={mode==="client"} />
      </button>
      <button onClick={()=>setMode("driver")} style={{ padding: "6px 8px", borderRadius: 12, border: 0, background: mode==="driver" ? "white" : "transparent", cursor: "pointer", boxShadow: mode==="driver" ? "0 4px 12px rgba(0,0,0,0.15)" : "none" }}>
        <DriverIcon active={mode==="driver"} />
      </button>
      <button onClick={()=>setMode("track")} style={{ padding: "8px 10px", borderRadius: 10, border: 0, background: mode==="track"?"white":"rgba(255,255,255,0.25)", color: mode==="track"?TEXT_DARK:"white", fontWeight: 900, fontSize: 12 }}>{t.suivi}</button>
    </div>
  </div>

  {/* السطر 2 - INSTALL صغير - ماشي مقطوع */}
  {!isInstalled && (
    <div style={{ marginTop: 12 }}>
      <button onClick={handleInstallClick} style={{ background: "white", color: TEXT_DARK, padding: "7px 14px", border: 0, borderRadius: 20, fontWeight: 900, cursor: "pointer", fontSize: 13, display: "inline-flex", alignItems: "center", gap: 6, animation: "bounceBtn 1.6s infinite", boxShadow: "0 4px 12px rgba(0,0,0,0.15)" }}>
        <InstallIcon /> {t.install} <span style={{ background: GRAD, color: "white", padding: "2px 8px", borderRadius: 20, fontSize: 10 }}>FREE</span>
      </button>
    </div>
  )}
</div>
