import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import {fetchHotels, fetchHotel, createHotel, updateHotel, deleteHotel} from '../../api/hotels';

const initialState = {
    items: [],
    total: 0,
    status: 'idle',
    error: null,
    currentHotel: null,
}

export const fetchHotelsList= createAsyncThunk('hotels/fetchHotels', async(filters)=>{
const response=await fetchHotels(filters);
return response;
} );

export const fetchHotelById=createAsyncThunk('hotels/fetchHotel', async(id)=>{
    const record=await fetchHotel(id);
    return record;
});

export const createNewHotel=createAsyncThunk('hotels/createHotel', async(formData)=>{
    const register=await createHotel(formData);
    return register;
});

export const updateHotelById=createAsyncThunk('hotels/updateHotel', async({id,formData})=>{
    const update=await updateHotel(id,formData);
    return update;
});

export const deleteHotelById=createAsyncThunk('hotels/deleteHotel',async(id)=>{
    const remove=await deleteHotel(id);
    return id;
});

const hotelsSlice = createSlice({
  name: "hotels",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
    .addCase(fetchHotelsList.pending, (state)=>{
        state.status='loading';
        state.error=null;
    })
    .addCase(fetchHotelsList.fulfilled, (state,action)=>{
        state.status='succeeded';
        state.items=action.payload.data;
        state.total=action.payload.total;
    })
    .addCase(fetchHotelsList.rejected,(state,action)=>{
        state.status='failed';
        state.error=action.error.message
    })
    .addCase(fetchHotelById.pending,(state)=>{
        state.status='loading';
        state.error=null;
    })
    .addCase(fetchHotelById.fulfilled,(state,action)=>{
        state.status='succeeded';
        state.currentHotel=action.payload.data;
    })
    .addCase(fetchHotelById.rejected,(state,action)=>{
        state.status='failed';
        state.error=action.error.message;
    })
    .addCase(createNewHotel.pending,(state)=>{
        state.status='loading';
        state.error=null;
    })
    .addCase(createNewHotel.fulfilled,(state,action)=>{
        state.status='succeeded';
        state.items.push(action.payload.data);
        state.total=state.total+1;})
    .addCase(createNewHotel.rejected,(state,action)=>{
        state.status='failed';
        state.error=action.error.message;
    })
    .addCase(updateHotelById.pending,(state)=>{
        state.status='loading';
        state.error=null;
    })
    .addCase(updateHotelById.fulfilled,(state,action)=>{
        state.status='succeeded';
        const ind=state.items.findIndex((hotel)=>hotel.id===action.payload.data.id);
        if(ind!==-1){
            state.items[ind]=action.payload.data;
        }
    })
    .addCase(updateHotelById.rejected,(state,action)=>{
        state.status='failed';
        state.error=action.error.message;
    })
    .addCase(deleteHotelById.pending,(state)=>{
        state.status='loading';
        state.error=null;
    })
    .addCase(deleteHotelById.fulfilled,(state,action)=>{
        state.status='succeeded';
        state.items=state.items.filter((hotel)=>hotel.id!==action.payload);
        state.total-=1;
    })
    .addCase(deleteHotelById.rejected,(state,action)=>{
        state.status='failed';
        state.error=action.error.message;
    })
}});

export default hotelsSlice.reducer;