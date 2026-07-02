import { BrowserRouter, Routes, Route } from "react-router-dom"
import Dashboard from "./pages/Dashboard"
import ItemDetail from "./pages/ItemDetail"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/item/:productName" element={<ItemDetail />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App