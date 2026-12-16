"use client";
import { finishes, type Finish } from "@/lib/config";

export type Piece = "wardrobe" | "kitchen";
export type Config = {
  piece: Piece;
  finish: Finish["id"];
  doors: 2 | 3;
  style: "sliding" | "hinged";
  handle: "brass" | "black";
  layout: "straight" | "island";
};

export const defaultConfig: Config = {
  piece: "wardrobe", finish: "walnut", doors: 3, style: "sliding", handle: "brass", layout: "straight",
};

export function describe(c: Config) {
  const f = finishes.find((x) => x.id === c.finish)!.name;
  const h = c.handle === "brass" ? "brass handles" : "matte black handles";
  if (c.piece === "wardrobe") return `${c.doors}-door ${c.style} wardrobe, ${f} finish, ${h}`;
  return `${c.layout === "island" ? "Modular kitchen with island" : "Straight modular kitchen"}, ${f} finish, ${h}`;
}

const handleColor = { brass: "#C58A4A", black: "#1B241F" } as const;

function Wardrobe({ c, fill }: { c: Config; fill: string }) {
  const x0 = 70, y0 = 44, w = 340, h = 312;
  const n = c.doors;
  const hc = handleColor[c.handle];
  const doors = Array.from({ length: n }, (_, i) => i);
  const dw = w / n;
  return (
    <g>
      <rect x={x0 - 8} y={y0 - 8} width={w + 16} height={h + 16} fill="#000" opacity="0.12" />
      <rect x={x0 - 8} y={y0 - 8} width={w + 16} height={h + 16} className="svg-fill" fill={fill} />
      {c.style === "sliding" ? (
        <>
          <rect x={x0} y={y0} width={w} height="8" fill="#000" opacity="0.25" />
          {doors.map((i) => {
            const pw = dw + 18;
            const x = x0 + i * (dw - 9);
            return (
              <g key={i}>
                <rect x={x} y={y0 + 8} width={pw} height={h - 8} className="svg-fill" fill={fill} stroke="#000" strokeOpacity="0.35" strokeWidth="1.5" />
                <rect x={x} y={y0 + 8} width={pw} height={h - 8} fill={i % 2 ? "#000" : "#fff"} opacity={i % 2 ? 0.12 : 0.07} />
                <rect x={i === n - 1 ? x + 14 : x + pw - 20} y={y0 + h / 2 - 40} width="6" height="80" rx="3" fill={hc} />
              </g>
            );
          })}
        </>
      ) : (
        doors.map((i) => (
          <g key={i}>
            <rect x={x0 + i * dw + 3} y={y0 + 3} width={dw - 6} height={h - 6} className="svg-fill" fill={fill} stroke="#000" strokeOpacity="0.35" strokeWidth="1.5" />
            <rect x={x0 + i * dw + 3} y={y0 + 3} width={dw - 6} height={h - 6} fill="#fff" opacity="0.05" />
            <rect x={i % 2 === 0 ? x0 + i * dw + dw - 20 : x0 + i * dw + 14} y={y0 + h / 2 - 28} width="6" height="56" rx="3" fill={hc} />
          </g>
        ))
      )}
      <rect x={x0 - 8} y={y0 + h + 8} width={w + 16} height="12" fill="#1B241F" opacity="0.85" />
    </g>
  );
}

function Kitchen({ c, fill }: { c: Config; fill: string }) {
  const hc = handleColor[c.handle];
  const island = c.layout === "island";
  const upper = [0, 1, 2, 3];
  return (
    <g>
      <rect x="30" y="30" width="420" height="300" fill="#E9E1D3" />
      {Array.from({ length: 6 }).map((_, i) => (
        <path key={i} d={`M30 ${150 + i * 28}H450`} stroke="#C9B79C" strokeWidth="1" opacity="0.6" />
      ))}
      {upper.map((i) => (
        <g key={`u${i}`}>
          <rect x={46 + i * 100} y="44" width="96" height="104" className="svg-fill" fill={fill} stroke="#000" strokeOpacity="0.35" strokeWidth="1.5" />
          <rect x={46 + i * 100} y="44" width="96" height="104" fill={i % 2 ? "#000" : "#fff"} opacity={i % 2 ? 0.1 : 0.06} />
          <rect x={i % 2 ? 54 + i * 100 : 124 + i * 100} y="118" width="5" height="22" rx="2.5" fill={hc} />
        </g>
      ))}
      <rect x="30" y="222" width="420" height="14" fill="#2B2F31" />
      {upper.map((i) => (
        <g key={`l${i}`}>
          <rect x={30 + i * 105} y="236" width="105" height={island ? 82 : 100} className="svg-fill" fill={fill} stroke="#000" strokeOpacity="0.35" strokeWidth="1.5" />
          <rect x={30 + i * 105} y="236" width="105" height={island ? 82 : 100} fill={i % 2 ? "#000" : "#fff"} opacity={i % 2 ? 0.1 : 0.06} />
          <rect x={52 + i * 105} y="244" width="60" height="5" rx="2.5" fill={hc} />
        </g>
      ))}
      <rect x="30" y={island ? 318 : 336} width="420" height="12" fill="#1B241F" opacity="0.85" />
      {island && (
        <g>
          <rect x="90" y="350" width="300" height="12" fill="#2B2F31" />
          <rect x="100" y="362" width="280" height="40" className="svg-fill" fill={fill} stroke="#000" strokeOpacity="0.35" strokeWidth="1.5" />
          <rect x="100" y="362" width="280" height="40" fill="#fff" opacity="0.06" />
          <rect x="190" y="368" width="100" height="5" rx="2.5" fill={hc} />
        </g>
      )}
    </g>
  );
}

function Seg<T extends string | number>({ label, value, options, onChange }: {
  label: string; value: T; options: { v: T; t: string }[]; onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-semibold">{label}</span>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={String(o.v)}
            type="button"
            aria-pressed={value === o.v}
            onClick={() => onChange(o.v)}
            className={`min-h-11 rounded-full border border-forest px-5 text-sm font-medium transition-colors ${value === o.v ? "bg-forest text-cream" : "text-forest hover:bg-sand"}`}
          >
            {o.t}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Customizer({ value, onChange, onEnquire }: {
  value: Config; onChange: (c: Config) => void; onEnquire: () => void;
}) {
  const set = (p: Partial<Config>) => onChange({ ...value, ...p });
  const fill = finishes.find((f) => f.id === value.finish)!.color;
  const light = value.finish === "ivory" || value.finish === "oak";

  return (
    <div className="flex flex-wrap items-stretch gap-10">
      <div className="min-w-[280px] flex-[1.2_1_420px]">
        <div className={`relative overflow-hidden rounded-sm p-4 transition-colors duration-500 ${light ? "bg-forest" : "bg-sand"}`}>
          <svg viewBox="0 0 480 420" className="h-auto w-full" role="img" aria-label={`Preview: ${describe(value)}`}>
            <rect y="372" width="480" height="48" fill="#000" opacity="0.08" />
            {value.piece === "wardrobe" ? <Wardrobe c={value} fill={fill} /> : <Kitchen c={value} fill={fill} />}
          </svg>
        </div>
      </div>
      <div className="flex min-w-[280px] flex-1 basis-[320px] flex-col gap-6">
        <Seg<Piece> label="Piece" value={value.piece} onChange={(v) => set({ piece: v })} options={[{ v: "wardrobe", t: "Wardrobe" }, { v: "kitchen", t: "Modular kitchen" }]} />
        <div className="flex flex-col gap-2">
          <span className="text-sm font-semibold">Finish: {finishes.find((f) => f.id === value.finish)!.name}</span>
          <div className="flex flex-wrap gap-3">
            {finishes.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-label={f.name}
                aria-pressed={value.finish === f.id}
                onClick={() => set({ finish: f.id })}
                className={`h-11 w-11 rounded-full border-2 transition-transform hover:scale-105 ${value.finish === f.id ? "border-brass-text ring-2 ring-brass ring-offset-2 ring-offset-cream" : "border-ink/20"}`}
                style={{ background: f.color }}
              />
            ))}
          </div>
        </div>
        {value.piece === "wardrobe" ? (
          <>
            <Seg<2 | 3> label="Doors" value={value.doors} onChange={(v) => set({ doors: v })} options={[{ v: 2, t: "2 doors" }, { v: 3, t: "3 doors" }]} />
            <Seg<"sliding" | "hinged"> label="Door style" value={value.style} onChange={(v) => set({ style: v })} options={[{ v: "sliding", t: "Sliding" }, { v: "hinged", t: "Hinged" }]} />
          </>
        ) : (
          <Seg<"straight" | "island"> label="Layout" value={value.layout} onChange={(v) => set({ layout: v })} options={[{ v: "straight", t: "Straight" }, { v: "island", t: "With island" }]} />
        )}
        <Seg<"brass" | "black"> label="Handles" value={value.handle} onChange={(v) => set({ handle: v })} options={[{ v: "brass", t: "Brass" }, { v: "black", t: "Matte black" }]} />
        <div className="mt-auto flex flex-col gap-4 border-t border-forest/20 pt-5">
          <p className="font-serif text-2xl font-semibold leading-snug text-forest">{describe(value)}</p>
          <button type="button" onClick={onEnquire} className="self-start rounded-sm bg-forest px-7 py-4 font-semibold text-cream transition-colors hover:bg-ink">
            Enquire about this design
          </button>
        </div>
      </div>
    </div>
  );
}
