import { useParams, useNavigate, useLocation } from "react-router-dom"
import { menuItems, categoryMeta } from "../data/products"
import useLang from "../hooks/useLang"

function ItemDetail() {
    const { productName } = useParams()
    const navigate = useNavigate()
    const [lang] = useLang()

    const item = menuItems.find(
        (i) => i.product.en === decodeURIComponent(productName)
    )

    const backLabel = lang === "ka" ? "მენიუში დაბრუნება" : "Back to menu"
    const priceLabel = lang === "ka" ? "ფასი" : "Price"
    const orderNote = lang === "ka"
        ? "შეკვეთისთვის მიმართეთ ადმინისტრატორს"
        : "Please order at the counter"

    if (!item) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-brand-black text-center px-4">
                <p className="text-white/40 text-sm mb-4">
                    {lang === "ka" ? "პროდუქტი ვერ მოიძებნა" : "Item not found"}
                </p>
                <button
                    onClick={() => navigate("/")}
                    className="text-sm text-brand-blue underline underline-offset-2"
                >
                    {backLabel}
                </button>
            </div>
        )
    }

    const name = item.product[lang]
    const description = item.description?.[lang]
    const categoryLabel = categoryMeta[item.category]?.label[lang] ?? item.category

    return (
        <div className="flex flex-col min-h-screen bg-brand-black max-w-md mx-auto">
            <div className="relative h-64 bg-brand-card flex items-center justify-center overflow-hidden">
                {item.image ? (
                    <img
                        src={item.image}
                        alt={name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                            e.target.style.display = "none"
                            e.target.nextSibling.style.display = "flex"
                        }}
                    />
                ) : null}
                <div
                    className="w-full h-full flex items-center justify-center"
                    style={{ display: item.image ? "none" : "flex" }}
                >
                    <div className="w-16 h-16 rounded-full border border-white/8 flex items-center justify-center">
                        <div className="w-6 h-6 rounded-full bg-white/8" />
                    </div>
                </div>

                <button
                    onClick={() => navigate("/")}
                    className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm border border-white/10 rounded-full w-9 h-9 flex items-center justify-center text-white/70 hover:text-white transition-colors"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M19 12H5M12 5l-7 7 7 7" />
                    </svg>
                </button>
            </div>

            <div className="flex-1 bg-brand-surface rounded-t-3xl -mt-4 px-5 pt-6 pb-10 border-t border-white/8">
                <span className="inline-block text-xs font-medium text-brand-blue bg-brand-blue/10 border border-brand-blue/20 px-2.5 py-1 rounded-full mb-4">
                    {categoryLabel}
                </span>

                <h1 className="text-xl font-semibold text-white mb-3 leading-snug">
                    {name}
                </h1>

                {description && (
                    <p className="text-sm text-white/45 leading-relaxed mb-6">
                        {description}
                    </p>
                )}

                <div className="border-t border-white/8 pt-4 flex items-center justify-between">
                    <span className="text-sm text-white/30">{priceLabel}</span>
                    <span className="text-2xl font-bold text-brand-blue">{item.price} ₾</span>
                </div>

                <p className="text-xs text-white/20 text-center mt-8">
                    {orderNote}
                </p>
            </div>
        </div>
    )
}

export default ItemDetail