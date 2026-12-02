import {useState,useEffect} from 'react'
import {useDispatch,useSelector} from 'react-redux'
import {fetchHotelsList,deleteHotelById} from '../features/hotels/hotelsSlice'
import HotelCard from '../components/HotelCard'
import { Helmet } from "react-helmet-async";
import Pagination from '../components/Pagination'
function HotelList({search}){
    const dispatch =useDispatch();
    const {items,total,status,error}=useSelector((state)=>state.hotels);

    const[minPrice,setMinPrice]=useState("");
    const[maxPrice,setMaxPrice]=useState("");
    const[showFilters,setShowFilters]=useState(false);
    const[page,setPage]=useState(1);
    const limit=8;

    useEffect(()=>{
        setPage(1);
    },[search]);
    
    useEffect(()=>{
        dispatch(fetchHotelsList({search,minPrice,maxPrice,limit,offset: (page-1)*limit,}));
    },[dispatch,search,minPrice,maxPrice,page]);       
    
    const totalPages = Math.ceil(total / limit);

const handleDelete = async (id) => {
  if (window.confirm("Delete this hotel?")) {
    await dispatch(deleteHotelById(id));
    if(items.length === 1 && page > 1) {
      setPage(page - 1);
    }
    alert("Hotel deleted successfully.");
  }
};
    return (
        <div className="page">
            <Helmet>
                <title >Hotel List | Find-Out</title>
                <meta name="description" content="Find-Out — search hotels by title and price, view details and location on a map." />
            </Helmet>
            <div className="list-head">
            <h1 className="page-title">Hotel List</h1>
            <button className="btn btn-filter" onClick={()=>setShowFilters(!showFilters)}>Filter</button>
            </div>
            <div className="filter-row" style={{visibility: showFilters ? 'visible' : 'hidden'}}>
            <input type="number" value={minPrice} placeholder="Min Price" onChange={(e)=>{setMinPrice(e.target.value); setPage(1);}} className="filter-input" />
            <input type="number" value={maxPrice} placeholder="Max Price" onChange={(e)=>{setMaxPrice(e.target.value); setPage(1);}} className="filter-input" />
            </div>
           <div className="grid-wrap">
           <p className="status-line">{status==="loading" ? "Loading..." : status==="failed" ? `Error : ${error}` : ""}</p>
            <div className="hotel-grid">
                {items.map((hotel)=>(
                    <HotelCard key={hotel.id} hotel={hotel} onDelete={handleDelete}/>
                ))}
            </div>
            {status!=="loading" && status!=="failed" && items.length===0 && (
                <p className="no-results">No hotels found for the given values.</p>
            )}
            </div>
            <Pagination page={page} totalPages={totalPages} onPageChange={(newPage) => setPage(newPage)} />
        
        </div>
    );
}

export default HotelList;