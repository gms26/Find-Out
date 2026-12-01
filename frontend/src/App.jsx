
import {Routes,Route,Link}from 'react-router-dom'
import HotelList from './pages/HotelList.jsx'
import HotelDetails from './pages/HotelDetails.jsx'
import HotelFormPage from './pages/HotelFormPage.jsx'
import './App.css'

function App() {
  

  return (
    <>
      <div className="brand-bar">Find-Out</div>
      <header className="app-header"><Link to="/add">Add Hotel</Link></header>
      <Routes>
        <Route path="/" element={<HotelList />} />
        <Route path="/hotels/:id" element={<HotelDetails />}/>
        <Route path="/add" element={<HotelFormPage />}/>
        <Route path="/edit/:id" element={<HotelFormPage />}/>

      </Routes>
    </>
  )
}

export default App
