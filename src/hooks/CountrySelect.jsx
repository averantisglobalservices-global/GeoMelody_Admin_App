import { useEffect, useRef, useState } from "react";
import { countries } from "../data/countries";
import { Input } from "antd";

// Change this if you host your own flag images.
const flagSrc = (code) => `https://flagcdn.com/w40/${code.toLowerCase()}.png`;

function Flag({ code }) {
  return <img src={flagSrc(code)} alt="" loading="lazy" className="h-5 w-7 shrink-0 rounded-sm object-cover" />;
}

export default function CountrySelect({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const box = useRef(null);
  const selected = countries.find((c) => c.code === value);

  const q = query.trim().toLowerCase();
  const results = countries.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.code.toLowerCase() === q ||
      c.dialCode.includes(q)
  );

  useEffect(() => {
    const outside = (e) => !box.current.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", outside);
    return () => document.removeEventListener("mousedown", outside);
  }, []);

  function pick(country) {
    onChange?.(country);
    setOpen(false);
    setQuery("");
  }

  return (
    <div ref={box} className="w-72" onKeyDown={(e) => e.key === "Escape" && setOpen(false)} style={{ position: 'relative' }}>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}
        className="flex h-14 w-full items-center gap-3 rounded-xl border border-amber-300 bg-white px-3 text-left country-dropdown-button">
        {selected ? (
          <>
            <Flag code={selected.code} />
            <span className="truncate">{selected.name}</span>
            <span className="ml-auto text-slate-500">{selected.dialCode}</span>
          </>
        ) : (
          <span className="text-slate-500">Select country</span>
        )}
      </button>

      {open && (
        <div className="country-dropdown">
          <Input autoFocus value={query} onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && results[0]) {
                e.preventDefault();
                pick(results[0]);
              }
            }}
            placeholder="Search by name or dial code" aria-label="Search countries"
            className="w-full rounded-lg border px-3 py-2 outline-none focus:border-blue-500" />
          <ul className="country-list">
            {results.map((c) => (
              <li key={c.code}>
                <button type="button" onClick={() => pick(c)}
                  className={`flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left hover:bg-blue-50 ${c.code === value ? "bg-blue-100" : ""}`}>
                  <Flag code={c.code} />
                  <span className="truncate">{c.name}</span>
                  <span className="ml-auto text-sm text-slate-500">{c.dialCode}</span>
                </button>
              </li>
            ))}
            {results.length === 0 && <li className="p-2 text-sm text-slate-500">No country matches “{query}”.</li>}
          </ul>
        </div>
      )}
    </div>
  );
}
