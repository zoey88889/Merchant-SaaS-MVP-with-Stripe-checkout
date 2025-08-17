import Link from "next/link";

export default function Success() {
  return (
    <div style={{ textAlign: "center", marginTop: "4rem" }}>
      <h1>支付成功 🎉</h1>
      <p>谢谢你完成订阅！</p>
      <Link href="/">返回首页</Link>
    </div>
  );
}
