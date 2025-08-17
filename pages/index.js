export default function Home() {
  async function handleCheckout(plan) {
    const res = await fetch(`/api/checkout_sessions?plan=${plan}`, {
      method: "POST",
    });
    const data = await res.json();
    window.location.href = data.url;
  }

  return (
    <div style={{ textAlign: "center", marginTop: "4rem" }}>
      <h1>订阅方案</h1>
      <button onClick={() => handleCheckout("basic")}>Basic</button>
      <button onClick={() => handleCheckout("premium")}>Premium</button>
      <button onClick={() => handleCheckout("platinum")}>Platinum</button>
    </div>
  );
}
