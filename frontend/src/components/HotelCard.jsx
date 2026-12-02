import {useNavigate} from 'react-router-dom'


function HotelCard({hotel,onDelete}){
    const navigate = useNavigate();
    return(<div className="hotel-card">
        <div className="hotel-card-body" onClick={()=> navigate(`/hotels/${hotel.id}`)}>
        <img className="hotel-card-img" src={hotel.image_url} alt={hotel.title} />
        <h3>{hotel.title}</h3>
        <p className="hotel-card-price">₹{hotel.price}</p>
        <p className="hotel-card-desc">{hotel.description.slice(0,100)}...</p>
        <div className="hotel-card-actions">
            <button className="btn btn-edit" onClick={(e)=> {e.stopPropagation(); navigate(`/edit/${hotel.id}`);}}>Edit</button>
            <button className="btn btn-delete" onClick={(e)=>{e.stopPropagation(); onDelete(hotel.id);}}>Delete</button>
        </div>
        </div>
    </div>)
}



export default HotelCard;