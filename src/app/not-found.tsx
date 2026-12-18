export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center bg-[#0a0a0a] px-6 text-center text-white">
      <div>
        <img src="/brand/mark-gold.png" alt="" width={60} height={67} className="mx-auto h-14 w-auto" />
        <h1 className="mt-6 text-4xl font-semibold tracking-tight">Page not found</h1>
        <p className="mt-3 text-white/70">This address doesn&apos;t exist.</p>
      </div>
    </main>
  );
}
