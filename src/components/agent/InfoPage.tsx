import type { ReactNode } from "react";

export function InfoPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-4 px-6 py-20 text-ink-950">
      <a href="/" className="text-sm text-ink-950/60 hover:text-ink-950">
        ← CR Mesquita
      </a>
      <h1 className="text-3xl font-semibold sm:text-4xl">{title}</h1>
      <div className="flex flex-col gap-4 leading-relaxed">{children}</div>
    </main>
  );
}
