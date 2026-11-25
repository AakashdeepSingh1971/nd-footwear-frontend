import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap empty section">
      <h1>Page not found</h1>
      <p>The page you were looking for doesn&apos;t exist.</p>
      <Link href="/shop/" className="btn btn-gold">
        Browse footwear
      </Link>
    </div>
  );
}
