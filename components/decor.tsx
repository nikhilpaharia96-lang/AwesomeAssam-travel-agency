/* Assam decorations. Purely visual, so they are hidden from screen readers. */
const art = (name: string, className: string) => (
  <img src={`/decor/${name}.webp`} alt="" aria-hidden loading="lazy" className={`pointer-events-none select-none ${className}`} />
);

export function GamosaBorder() {
  return <div aria-hidden className="relative z-10 h-12 bg-white bg-[url('/decor/border.webp')] bg-[length:auto_300%] bg-center bg-repeat-x" />;
}

export function RiverBand() {
  return (
    <section className="relative z-10 overflow-hidden bg-white">
      <div className="relative">
        {art("hills", "w-full min-h-56 object-cover object-bottom")}
        {art("hornbill", "decor-fly absolute top-2 w-28 md:w-56")}
      </div>
      <div className="relative h-28 bg-gradient-to-b from-[#163126] to-[#2f5d55] md:h-40">
        {art("boat", "decor-drift absolute bottom-4 w-56 md:w-[28rem]")}
      </div>
    </section>
  );
}

export function CultureShowcase() {
  return (
    <section className="relative z-10 overflow-hidden bg-white px-6 py-20 text-center">
      {art("bamboo", "absolute left-0 top-0 hidden h-full lg:block")}
      {art("bamboo", "absolute right-0 top-0 hidden h-full -scale-x-100 lg:block")}
      {art("orchid", "decor-sway absolute left-2 top-0 w-14 md:left-40 md:w-24")}
      <h2 className="font-display text-3xl font-bold md:text-5xl">Feel the rhythm of Assam</h2>
      <p className="mt-3 text-text-muted">Bihu, bell metal and the beat of the dhol.</p>
      <div className="mx-auto mt-10 flex max-w-4xl items-end justify-center gap-4 md:gap-12">
        {art("xorai", "h-32 md:h-56")}
        {art("dancer", "h-64 md:h-[28rem]")}
        {art("dhol", "h-24 md:h-44")}
      </div>
    </section>
  );
}

export function TeaBand() {
  return (
    <section className="relative z-10 overflow-hidden bg-white">
      {art("elephant", "decor-drift relative z-10 -mb-10 h-32 w-auto md:-mb-20 md:h-64")}
      {art("tea", "relative z-20 w-full min-h-32 object-cover object-bottom mix-blend-multiply")}
    </section>
  );
}
