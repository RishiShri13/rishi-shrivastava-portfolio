export default function Loading() {
  return (
    <div className="fixed inset-0 z-[999] bg-bg flex flex-col items-center justify-center gap-4">
      <div className="w-2.5 h-2.5 rounded-full bg-orange animate-pulse2" />
      <div className="font-mono text-xs tracking-[0.25em] text-off-white-dim uppercase">
        Loading
      </div>
    </div>
  );
}
