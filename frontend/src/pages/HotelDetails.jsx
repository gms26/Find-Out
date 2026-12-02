import {useState,useEffect} from "react";
import {useDispatch,useSelector} from "react-redux";
import {useParams} from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {fetchHotelById} from "../features/hotels/hotelsSlice";

function HotelDetails(){
    const dispatch=useDispatch();
    const {id}=useParams();
    const{currentHotel,status,error}=useSelector((state)=>state.hotels);
    const [userLocation,setUserLocation]=useState(null);

    useEffect(()=>{
        dispatch(fetchHotelById(id));
        navigator.geolocation.getCurrentPosition((position) => {
            const { latitude, longitude } = position.coords;
           setUserLocation({ latitude, longitude });
        }, (error) => {
            console.error("Error getting user's location:", error);
        });
    },[dispatch,id]);

    return(
    
    
        status==="loading" ? <p>Loading...</p> :
        status==="failed" ? <p>Error: {error}</p> :
        currentHotel ? <div className="page"> <div className="hotel-detail"> <Helmet><title>{currentHotel.title} | Find-Out</title><meta name="description" content={currentHotel.description} /></Helmet> <img className="hotel-detail-img" src={currentHotel.image_url} alt={currentHotel.title}/> <h2>{currentHotel.title}</h2> <p className="hotel-detail-price">₹{currentHotel.price}</p> <p>{currentHotel.description}</p> <p>{currentHotel.latitude} and {currentHotel.longitude}</p> <iframe className="hotel-map"
    src={`https://www.google.com/maps?q=${currentHotel.latitude},${currentHotel.longitude}&output=embed`}
    width="600"
    height="450"
    frameBorder="0"
    style={{ border: 0 }}
    allowFullScreen
></iframe>{userLocation && <p>User's Location: {userLocation.latitude}, {userLocation.longitude}</p>} </div> </div> : <p>Hotel not found</p>
    )
}

export default HotelDetails;  