
import { useState } from 'react'
import {Routes,Route,Link}from 'react-router-dom'
import HotelList from './pages/HotelList.jsx'
import HotelDetails from './pages/HotelDetails.jsx'
import HotelFormPage from './pages/HotelFormPage.jsx'
import './App.css'

function App() {
  const [search, setSearch] = useState("")

  return (
    <>
      <div className="brand-bar">
        <Link to="/" className="brand-name">Find-Out</Link>
        <div className="search-box">
          <input type="text" value={search} placeholder="Search..." onChange={(e)=>setSearch(e.target.value)} className="filter-input" />
          <span className="search-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="21" y2="21"/></svg></span>
        </div>
        <span></span>
      </div>
      <header className="app-header"><Link to="/add">Add Hotel</Link></header>
      <Routes>
        <Route path="/" element={<HotelList search={search} setSearch={setSearch} />} />
        <Route path="/hotels/:id" element={<HotelDetails />}/>
        <Route path="/add" element={<HotelFormPage />}/>
        <Route path="/edit/:id" element={<HotelFormPage />}/>

      </Routes>
    </>
  )
}

export default App
