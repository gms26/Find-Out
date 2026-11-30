import {useNavigate} from 'react-router-dom'


function HotelCard({hotel,onDelete}){
    const navigate = useNavigate();
    return(<div>
        <div onClick={()=> navigate(`/hotels/${hotel.id}`)}>
        <img src={hotel.image_url} alt={hotel.title} />
        <h3>{hotel.title}</h3>
        <p>₹{hotel.price}</p>
        <p>{hotel.description.slice(0,100)}...</p>
        
            <button onClick={(e)=> {e.stopPropagation(); navigate(`/edit/${hotel.id}`);}}>Edit</button>
            <button onClick={(e)=>{e.stopPropagation(); onDelete(hotel.id);}}>Delete</button>
        </div>
    </div>)
}



export default HotelCard;