export default function NotFound() {
  return (
    <html lang="en"><body style={{ fontFamily: "system-ui", display: "grid", placeItems: "center", minHeight: "100dvh", margin: 0 }}>
      <div style={{ textAlign: "center" }}>
        <p style={{ fontFamily: "ui-monospace,monospace", fontSize: 12, letterSpacing: ".14em", opacity: .6 }}>404</p>
        <h1 style={{ fontSize: 48, letterSpacing: "-0.04em", margin: "12px 0" }}>Page not found</h1>
        <a href="/ui" style={{ display: "inline-block", marginTop: 12, padding: "10px 20px", borderRadius: 999, background: "#0a0a0a", color: "#fff", textDecoration: "none", fontSize: 14 }}>Browse components</a>
      </div>
    </body></html>
  );
}
