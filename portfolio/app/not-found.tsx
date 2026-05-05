import Link from "next/link";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="min-h-[80vh] flex items-center">
        <div className="container-x max-w-[900px]">
          <div className="font-mono text-xs text-accent uppercase tracking-wider mb-6">
            Error 404
          </div>
          <h1 className="display mb-10">
            Page <em>not found.</em>
          </h1>
          <p className="text-[19px] leading-[1.65] max-w-[55ch] mb-12 font-light">
            The page you're looking for doesn't exist, or has been moved.
            Nothing here for you — but there might be something on the homepage.
          </p>
          <Link
            href="/"
            className="
              inline-flex items-center gap-2
              font-mono text-sm text-fg-muted hover:text-accent
              transition-colors pb-1 border-b border-fg-subtle hover:border-accent
            "
          >
            ← Back home
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
