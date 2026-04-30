import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-paper">
      <main className="mx-auto max-w-[1180px] px-6 py-10">
        <section className="rounded-lg border border-line bg-white/80 p-6 shadow-[0_18px_48px_rgba(34,48,54,0.1)]">
          <p className="mb-3.5 text-xs font-bold uppercase text-[#4f8f7e]">404</p>
          <h1 className="m-0 text-4xl font-bold">Topic not found</h1>
          <Link className="mt-5 inline-flex min-h-10 items-center justify-center rounded-lg border border-ink/10 bg-ink px-3 py-2 text-sm font-bold text-white" href="/">
            返回学习路径
          </Link>
        </section>
      </main>
    </div>
  );
}
