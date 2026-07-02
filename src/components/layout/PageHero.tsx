export function PageHero({ title, description }: { title: string; description?: string }) {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-green-900 to-green-700 px-4 py-16 text-center text-white sm:px-6 lg:px-8">
      <div className="pattern-islamic-overlay absolute inset-0" />
      <div className="absolute inset-0 bg-black/20" />
      <div className="relative mx-auto max-w-3xl">
        <h1 className="text-3xl font-extrabold sm:text-4xl">{title}</h1>
        {description && (
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
