import { categoryMeta } from "../data/products"

function Navbar({ categories, active, onSelect, lang }) {
  const allLabel = lang === "ka" ? "ყველა" : "All"

  return (
    <div className="bg-brand-black border-b border-white/8 sticky top-0 z-10">
      <div className="flex gap-2 px-4 py-3 overflow-x-auto scrollbar-hide">
        <button
          onClick={() => onSelect("all")}
          className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all border
            ${active === "all"
              ? "bg-brand-red text-white border-brand-red"
              : "bg-transparent text-white/50 border-white/15 hover:border-white/30 hover:text-white/80"
            }`}
        >
          {allLabel}
        </button>

        {categories.map((cat) => {
          const meta = categoryMeta[cat]
          return (
            <button
              key={cat}
              onClick={() => onSelect(cat)}
              className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all border whitespace-nowrap
                ${active === cat
                  ? "bg-brand-red text-white border-brand-red"
                  : "bg-transparent text-white/50 border-white/15 hover:border-white/30 hover:text-white/80"
                }`}
            >
              {meta?.label[lang] ?? cat}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default Navbar