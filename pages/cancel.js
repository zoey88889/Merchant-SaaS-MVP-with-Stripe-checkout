import Link from "next/link";

export default function Cancel() {
  return (
    <div style={{ textAlign: "center", marginTop: "4rem" }}>
      <h1>支付已取消 ❌</h1>
      <p>别担心，你可以随时再试一次。</p>
      <Link href="/">返回首页</Link>
    </div>
  );
}
