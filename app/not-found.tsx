import Link from "next/link";

export default function NotFound() {
  return (
    <div className="relative -mt-[4.25rem] overflow-hidden pt-[4.25rem]">
      <div aria-hidden className="bg-grid mask-fade pointer-events-none absolute inset-0" />
      <div className="container-page relative flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
        <p className="font-mono text-sm text-brand">404</p>
        <h1 className="mt-4 text-[2.6rem] font-semibold tracking-[-0.04em] sm:text-[3.4rem]">This page doesn&apos;t exist.</h1>
        <p className="lead mt-4 max-w-xl">The link may be out of date. These are the best places to continue:</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">
            Home
          </Link>
          <Link href="/work" className="btn-secondary">
            Case studies
          </Link>
          <Link href="/#contact" className="btn-secondary">
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
}
