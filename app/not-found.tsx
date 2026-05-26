import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center bg-obsidian">
      <div className="container-x text-center max-w-xl mx-auto py-32">
        <p className="eyebrow mb-6 justify-center">404 · Not Found</p>
        <h1 className="font-display text-display-lg text-ivory">
          That page is <span className="serif-italic text-champagne">closed.</span>
        </h1>
        <p className="mt-6 font-serif text-lg text-parchment">
          Let's get you back to a working chair.
        </p>
        <div className="mt-10">
          <Link href="/" className="btn-primary">Return Home</Link>
        </div>
      </div>
    </section>
  );
}
