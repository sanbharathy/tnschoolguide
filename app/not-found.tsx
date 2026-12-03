import Link from "next/link";

export default function NotFound() {
  return (
    <div className="prose page">
      <h1>பக்கம் கிடைக்கவில்லை <span className="en" lang="en">Page not found</span></h1>
      <p>இந்த முகவரியில் பக்கம் இல்லை. <Link href="/">முகப்புக்குச் செல்லவும்</Link>.</p>
    </div>
  );
}
