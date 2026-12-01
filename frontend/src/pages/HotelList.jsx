import {useState,useEffect} from 'react'
import {useDispatch,useSelector} from 'react-redux'
import {fetchHotelsList,deleteHotelById} from '../features/hotels/hotelsSlice'
import HotelCard from '../components/HotelCard'
import { Helmet } from "react-helmet-async";

function HotelList(){
    const dispatch =useDispatch();
    const {items,total,status,error}=useSelector((state)=>state.hotels);

    const [search,setSearch]=useState("");
    const[minPrice,setMinPrice]=useState("");
    const[maxPrice,setMaxPrice]=useState("");
    const[showFilters,setShowFilters]=useState(false);
    const[page,setPage]=useState(1);
    const limit=8;
    
    useEffect(()=>{
        dispatch(fetchHotelsList({search,minPrice,maxPrice,limit,offset: (page-1)*limit,}));
    },[dispatch,search,minPrice,maxPrice,page]);       
    
    const totalPages = Math.ceil(total / limit);

const handleDelete = async (id) => {
  if (window.confirm("Delete this hotel?")) {
    await dispatch(deleteHotelById(id));
    alert("Hotel deleted successfully.");
  }
};
    return (
        <div className="page">
            <Helmet>
                <title >Hotel List | Find-Out</title>
                <meta name="description" content="Find-Out — search hotels by title and price, view details and location on a map." />
            </Helmet>
            <h1 className="page-title">Hotel List</h1>
            <div className="search-row">
            <div className="search-box">
            <input type="text" value={search}  placeholder="Search..." onChange={(e)=>{setSearch(e.target.value); setPage(1);}} className="filter-input" />
            <span className="search-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="21" y2="21"/></svg></span>
            </div>
            <button className="btn btn-filter" onClick={()=>setShowFilters(!showFilters)}>Filter</button>
            </div>
            {showFilters && (
            <div className="filter-row">
            <input type="number" value={minPrice} placeholder="Min Price" onChange={(e)=>{setMinPrice(e.target.value); setPage(1);}} className="filter-input" />
            <input type="number" value={maxPrice} placeholder="Max Price" onChange={(e)=>{setMaxPrice(e.target.value); setPage(1);}} className="filter-input" />
            </div>
            )}
           {status==="loading"? (<p>Loading...</p>):status==="failed"?(<p>Error : {error}</p>):(null)}
            <div className="hotel-grid">
                {items.map((hotel)=>(
                    <HotelCard key={hotel.id} hotel={hotel} onDelete={handleDelete}/>
                ))}
            </div>
            <div className="pagination">
                {Array.from({ length: totalPages }, (_, i) => (
                    <button key={i + 1} onClick={() => setPage(i + 1)} disabled={page === i + 1}>
                        {i + 1}
                    </button>
                ))}
            </div>
        
        </div>
    );
}

export default HotelList;