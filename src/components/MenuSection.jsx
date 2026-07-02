import MenuCard from "./MenuCard"
import { categoryMeta } from "../data/products"

function MenuSection({ category, items, lang }) {
  if (items.length === 0) return null

  const meta = categoryMeta[category]
  const label = meta?.label[lang] ?? category

  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-white/90 uppercase tracking-widest">
          {label}
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {items.map((item, index) => (
          <MenuCard key={`${item.product.en}-${index}`} item={item} lang={lang} />
        ))}
      </div>
    </section>
  )
}

export default MenuSection