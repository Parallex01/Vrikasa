const items = ["Home furniture", "Office furniture", "Modular kitchens", "Wardrobes", "Made to measure", "Lucknow"];

export default function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden bg-forest py-6 text-cream" aria-hidden="true">
      <div className="marquee-track flex w-max gap-14 whitespace-nowrap text-[15px] font-medium uppercase tracking-[0.16em]">
        {[...row, ...row].map((t, i) => (
          <span key={i} className="flex items-center gap-14">
            {t}
            <span className="h-1.5 w-1.5 rounded-full bg-brass" />
          </span>
        ))}
      </div>
    </div>
  );
}
