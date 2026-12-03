import Link from "next/link";

export function ModuleIndex({ title, backHref, backLabel, entries }) {
  const cardClass = "block rounded-xl border bg-card p-5 text-card-foreground shadow-sm";

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-6 px-3 py-6 sm:px-5 sm:py-8">
      <Link href={backHref} className="text-sm text-muted-foreground hover:underline">
        ← {backLabel}
      </Link>
      <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
      <div className="grid gap-4 sm:grid-cols-2">
        {entries.map(({ href, title, description }) => {
          const card = (
            <>
              <h2 className="text-lg font-semibold">{title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{description}</p>
            </>
          );

          return href ? (
            <Link key={title} href={href} className={`${cardClass} transition hover:shadow-md`}>
              {card}
            </Link>
          ) : (
            <div key={title} className={cardClass}>{card}</div>
          );
        })}
      </div>
    </main>
  );
}
