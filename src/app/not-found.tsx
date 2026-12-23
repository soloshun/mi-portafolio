import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="wrap page">
      <h1>Nothing here yet.</h1>
      <p>
        <Link href="/">Back to the start</Link>
      </p>
    </main>
  );
}
