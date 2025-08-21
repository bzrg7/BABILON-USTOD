import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";  
import axios from "axios";  

export const fetchCategoryData = createAsyncThunk(  
  "data/fetchCategoryData",  
  async () => {  
    try {  
      const response = await axios.get(`https://youtalok-ustod-api-c443.twc1.net/api/parentCategory`);  
      return response.data; 
    } catch (error) {  
      throw new Error('Failed to fetch category data: ' + error.message);  
    }  
  }  
);  

export const headerSlice = createSlice({  
  name: "header",  
  initialState: {  
    category: [],  
    loading: false,  
    error: null,
  },  
  reducers: {},  
  extraReducers: (builder) => {  
    builder  
      .addCase(fetchCategoryData.pending, (state) => {  
        state.loading = true; 
        state.error = null;   
      })  
      .addCase(fetchCategoryData.fulfilled, (state, action) => {  
        state.loading = false; 
        state.category = action.payload;
      })  
      .addCase(fetchCategoryData.rejected, (state, action) => {  
        state.loading = false;
        state.error = action.error.message;
      });  
  },  
});  

export default headerSlice.reducer;
