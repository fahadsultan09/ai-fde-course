import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black font-sans">
      <main className="max-w-3xl w-full p-8 text-center">
        <header className="mb-8">
          <h1 className="text-4xl font-bold">WorkBot</h1>
          <p className="mt-2 text-sm text-muted-foreground">Smart automation for your team</p>
          <div className="mt-3">
            <Link className="underline" href="/settings">Settings</Link>
          </div>
        </header>

        <section className="mb-8">
          <p className="text-lg text-zinc-700 dark:text-zinc-300">WorkBot helps you automate routine tasks and frees your team to focus on high-impact work.</p>
        </section>

        <div className="flex gap-4 justify-center">
          <Link href="/settings" className="rounded bg-foreground text-background px-4 py-2">Settings</Link>
          <Link href="/api/health" className="rounded border px-4 py-2">Health</Link>
        </div>
      </main>
    </div>
  );
}
