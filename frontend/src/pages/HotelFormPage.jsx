import {useState,useEffect} from 'react'
import {useDispatch,useSelector} from 'react-redux'
import {useNavigate,useParams} from 'react-router-dom'
import {createNewHotel,updateHotelById,fetchHotelById} from '../features/hotels/hotelsSlice'
import {Helmet} from 'react-helmet-async'


const HotelFormPage = ()=>{
 const [preview,setPreview]= useState('')
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const {id} = useParams()
  const hotel = useSelector(state=>state.hotels.currentHotel)
  const [formData,setFormData] = useState({
    title:'',
    description:'',
    latitude:'',
    longitude:'',
    price:'',
   
  })
  useEffect(()=>{
    if(id){
        dispatch(fetchHotelById(id))
    }
  },[id,dispatch])
  useEffect(()=>{
    if(hotel){
        setFormData({
            title:hotel.title,
            description:hotel.description,
            latitude:hotel.latitude,
            longitude:hotel.longitude,
            price:hotel.price,
        })
        setPreview(hotel.image_url)
    }
  },[hotel])
  async function handleSubmit(e){
    e.preventDefault()
    if(formData.title==="" || formData.description==="" || formData.latitude==="" || formData.longitude==="" || formData.price===""){
     alert("Please fill in all fields");
     return;
    }
     const data = new FormData();
     if(formData.latitude < -90 || formData.latitude > 90) {
      alert("Latitude must be between -90 and 90");
      return;
    }
    if(formData.longitude < -180 || formData.longitude > 180) {
      alert("Longitude must be between -180 and 180");
      return;
    }
     if(formData.price<=0){
      alert("Price must be greater than 0");
      return;
    }
    if(!formData.image && !id){
      alert("Please choose an image");
      return;
    }
    data.append("title", formData.title);
    data.append("description", formData.description);
    data.append("latitude", formData.latitude);
    
    data.append("longitude", formData.longitude);
    
    data.append("price", formData.price);
   
      if (formData.image) {
        data.append("image", formData.image);
    }
    

      if (id) {
        try {
          await dispatch(updateHotelById({ id, formData: data })).unwrap().then(() => {
            navigate("/");
          });
        } catch (error) {
          alert("Error updating hotel:", error);
        }
      } else {
       try {
          await dispatch(createNewHotel(data)).unwrap().then(() => {
            navigate("/");
        });
      } catch (error) {
        alert("Error creating new hotel:", error);
      }
    }
}
  return (
    <div className="page form-page">
      <Helmet>
        <title>{id ? 'Edit Hotel | Find-Out' : 'Add Hotel | Find-Out'}</title>
        <meta name="description" content="Find-Out — add or edit a hotel with image, title, description, location and price." />
      </Helmet>
      {id ? <h1>Edit Hotel</h1> : <h1>Add Hotel</h1>}
        
        <form className="hotel-form" onSubmit={handleSubmit}>
<input
  type="file"
  onChange={(e) => {
    const file = e.target.files[0];
    setFormData({ ...formData, image: file });
    setPreview(URL.createObjectURL(file));
  }}           
/>            
<p>Title</p>
<input type="text" placeholder='Title' value={formData.title} onChange={(e)=>setFormData({...formData,title:e.target.value})} />
           <p>Description</p>
            <textarea rows="4" placeholder='Description' value={formData.description} onChange={(e)=>setFormData({...formData,description:e.target.value})} />
            <p>Latitude</p>
            <input type="number" placeholder='Latitude' value={formData.latitude} onChange={(e)=>setFormData({...formData,latitude:e.target.value})} />
            <p>Longitude</p>
            <input type="number" placeholder='Longitude' value={formData.longitude} onChange={(e)=>setFormData({...formData,longitude:e.target.value})} />
            <p>Price</p>
            <input type="number" placeholder='Price' value={formData.price} onChange={(e)=>setFormData({...formData,price:e.target.value})} />
            {(preview || hotel?.image_url) && (
  <img className="hotel-form-preview" src={preview || hotel?.image_url} alt={hotel?.title || 'Hotel'} />
)}
            <button className="btn btn-primary" type='submit'>Submit</button>
        </form>
    </div>
  )
} 
export default HotelFormPage