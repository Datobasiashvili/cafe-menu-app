import { useState, useMemo } from "react"
import { menuItems } from "../data/products"
import Search from "../components/Search"
import Navbar from "../components/Navbar"
import MenuSection from "../components/MenuSection"
import useLang from "../hooks/useLang"

const categories = [...new Set(menuItems.map((item) => item.category))]

function Dashboard() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [lang, setLang] = useLang()

  const visibleItems = useMemo(() => {
    let items = menuItems

    if (activeCategory !== "all") {
      items = items.filter((item) => item.category === activeCategory)
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      items = items.filter((item) =>
        item.product.ka.toLowerCase().includes(q) ||
        item.product.en.toLowerCase().includes(q)
      )
    }

    return items
  }, [activeCategory, searchQuery])

  const visibleCategories = useMemo(() => {
    const cats = new Set(visibleItems.map((i) => i.category))
    return categories.filter((c) => cats.has(c))
  }, [visibleItems])


  const noResults = visibleItems.length === 0
  const noResultsText = lang === "ka"
    ? `"${searchQuery}" ვერ მოიძებნა`
    : `No results for "${searchQuery}"`
  const clearText = lang === "ka" ? "გასუფთავება" : "Clear"
  const orderText = lang === "ka"
    ? "შეკვეთისთვის მიმართეთ ადმინისტრატორს"
    : "Please order at the counter"


  return (
    <div className="flex flex-col min-h-screen bg-brand-black max-w-md mx-auto">
      <header className="bg-brand-black px-4 pt-5 pb-4 border-b border-white/8">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2.5 mb-0.5">
              <img src="/logo.png" alt="Pomegranate Street Pool" className="h-7 w-auto" 
                onError={(e) => e.target.style.display = "none"} />
              <h1 className="text-lg font-semibold text-white tracking-tight">
                Pomegranate
              </h1>
            </div>
            <p className="text-xs text-white/35 ml-0">Street Pool Cafe · 10:00 – 18:00</p>
          </div>

          <div className="flex items-center bg-white/6 rounded-lg p-0.5 border border-white/8">
            <button
              onClick={() => setLang("ka")}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                lang === "ka"
                  ? "bg-brand-red text-white"
                  : "text-white/40 hover:text-white/70"
              }`}
            >
              ქარ
            </button>
            <button
              onClick={() => setLang("en")}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                lang === "en"
                  ? "bg-brand-red text-white"
                  : "text-white/40 hover:text-white/70"
              }`}
            >
              EN
            </button>
          </div>
        </div>

        <Search value={searchQuery} onChange={setSearchQuery} lang={lang} />

        <p className="text-xs text-white/25 text-center mt-3">{orderText}</p>
      </header>

      <Navbar
        categories={categories}
        active={activeCategory}
        onSelect={(cat) => {
          setActiveCategory(cat)
          setSearchQuery("")
        }}
        lang={lang}
      />

      <main className="flex-1 px-4 pt-5 pb-10">
        {noResults ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center mb-4">
              <svg className="w-5 h-5 text-white/20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            </div>
            <p className="text-white/40 text-sm">{noResultsText}</p>
            <button
              onClick={() => setSearchQuery("")}
              className="mt-3 text-sm text-brand-blue underline underline-offset-2"
            >
              {clearText}
            </button>
          </div>
        ) : (
          visibleCategories.map((category) => (
            <MenuSection
              key={category}
              category={category}
              items={visibleItems.filter((i) => i.category === category)}
              lang={lang}
            />
          ))
        )}
      </main>
    </div>
  )
}

export default Dashboard