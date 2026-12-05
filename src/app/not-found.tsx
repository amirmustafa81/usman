import Link from 'next/link';
export default function NotFound() {
  return (
    <section className="error-page container">
      <span className="concept-badge">404 · A PATH UNEXPLORED</span>
      <h1>
        Possibility is
        <br />
        somewhere else.
      </h1>
      <p>
        We couldn’t find that page. Head back to the homepage or explore what we can build together.
      </p>
      <Link href="/" className="button">
        Back to Home
      </Link>
    </section>
  );
}
