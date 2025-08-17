import { useEffect, useState } from "react";
import Link from "next/link";

export default function Success() {
  const [sid, setSid] = useState("");

  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get("session_id");
    if (s) setSid(s);
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "4rem" }}>
      <h1>✅ Payment successful!</h1>
      <p>Thanks for subscribing.</p>

      {sid ? (
        <a href={`/api/portal?session_id=${sid}`} style={{ display:"inline-block", marginTop:12 }}>
          Manage Subscription (Stripe Portal)
        </a>
      ) : (
        <p style={{ opacity:.7 }}>No session id found; refresh this page from the checkout redirect.</p>
      )}

      <div style={{ marginTop: 16 }}>
        <Link href="/">← Back to Home</Link>
      </div>
    </div>
  );
}
