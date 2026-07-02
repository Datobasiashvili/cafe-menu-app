function Search({ value, onChange, lang }) {
  const placeholder = lang === "ka" ? "მოძებნე მენიუში..." : "Search the menu..."

  return (
    <div className="relative">
      <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
      </svg>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-white/8 text-white placeholder-white/30 text-sm rounded-xl py-2.5 pl-9 pr-9 outline-none focus:bg-white/12 transition-colors border border-white/8"
      />
      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors text-base leading-none"
        >
          ✕
        </button>
      )}
    </div>
  )
}

export default Search