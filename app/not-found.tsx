import Link from "next/link";

export default function NotFound() {
  return (
    <div className="fixed inset-0 z-[2] flex flex-col items-center justify-center text-center px-6">
      <div className="eyebrow justify-center">404</div>
      <h1 className="font-display font-medium text-[clamp(36px,6vw,72px)] leading-tight">
        This page doesn&apos;t exist &mdash; <em className="text-orange not-italic italic">yet.</em>
      </h1>
      <p className="text-off-white-dim font-light mt-5 max-w-md">
        The page you&apos;re looking for may have moved, or never existed in the first place.
      </p>
      <Link href="/" className="btn-magnetic mt-10">
        <span className="fill" />
        Back to home
      </Link>
    </div>
  );
}
