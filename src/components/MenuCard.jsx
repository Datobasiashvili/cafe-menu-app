import { useNavigate } from "react-router-dom"

function MenuCard({ item, lang }) {
  const navigate = useNavigate()
  const name = item.product[lang]

  return (
    <div
      onClick={() => navigate(`/item/${encodeURIComponent(item.product.en)}`, { state: { lang } })}
      className="bg-brand-card rounded-2xl border border-white/8 overflow-hidden active:scale-95 transition-transform cursor-pointer"
    >
      <div className="h-32 bg-[#222222] flex items-center justify-center overflow-hidden">
        {item.image ? (
          <img
            src={item.image}
            alt={name}
            className="w-full h-full object-cover"
            onError={(e) => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex" }}
          />
        ) : null}
        <div
          className="w-full h-full flex items-center justify-center"
          style={{ display: item.image ? "none" : "flex" }}
        >
          <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center">
            <div className="w-4 h-4 rounded-full bg-white/10" />
          </div>
        </div>
      </div>

      <div className="p-3">
        <p className="text-sm font-medium text-white/90 leading-snug mb-2 line-clamp-2">
          {name}
        </p>
        <p className="text-base font-semibold text-brand-blue">
          {item.price} ₾
        </p>
      </div>
    </div>
  )
}

export default MenuCard