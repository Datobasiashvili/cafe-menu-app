import { useState } from "react"

function useLang() {
  const [lang, setLang] = useState(
    () => localStorage.getItem("lang") || "ka"
  )

  function changeLang(newLang) {
    localStorage.setItem("lang", newLang)
    setLang(newLang)
  }

  return [lang, changeLang]
}

export default useLang