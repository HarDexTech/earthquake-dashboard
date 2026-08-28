export default function Header() {
  return (
    <header className="bg-[#070e16] text-textcolor flex flex-col flex-wrap items-start justify-between gap-4 border-b border-border pb-8">
      <h1 className="mt-3 text-4xl font-medium sm:text-5xl">Seismic Watch</h1>
      <p className="mt-3 max-w-xl text-sm text-muted-foreground">
        Real earthquake events, straight from the U.S. Geological Survey. Adjust
        the filters and the whole dashboard re-queries.
      </p>
    </header>
  );
}
