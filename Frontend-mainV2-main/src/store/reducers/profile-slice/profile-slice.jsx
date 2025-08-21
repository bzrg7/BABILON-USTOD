import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";  
import axios from "axios";  

export const fetchCourses = createAsyncThunk("profile/fetchCourses", async () => {  
    const response = await axios.get("https://youtalok-ustod-api-a728.twc1.net/api/courses");  
    setAbout(response.data) 
    return response.data;  
});  

export const profileSlice = createSlice({  
    name: "profileSlice",  
    initialState: {  
        about: "",  
        courses: [],  
        loading: false,  
        error: null, 
        profiles:[],
        profile:{},
        course:{}
    },  
    reducers: {  
        setAbout: (state, action) => {  
            state.about = action.payload;  
        },  
        resetProfile: (state) => { 
            state.about = "";  
            state.courses = [];  
            state.loading = false;  
            state.error = null;  
        },
        setCourses:(state,action)=>{
            state.courses=action.payload
        },
        setProfiles:(state,action)=>{
            state.profiles=action.payload
        },
        setProfile:(state,action)=>{
            state.profile=action.payload
        },
        setCourse:(state,action)=>{
            state.course=action.payload
        }
    },  
    extraReducers: (builder) => {  
        builder  
            .addCase(fetchCourses.pending, (state) => {  
                state.loading = true;  
                state.error = null; 
            })  
            .addCase(fetchCourses.fulfilled, (state, action) => {  
                state.loading = false;  
                state.courses = action.payload;  
            })  
            .addCase(fetchCourses.rejected, (state, action) => {  
                state.loading = false;  
                state.error = action.error.message;  
                console.error(action.error); 
            });  
    },  
});  

export const { setAbout, resetProfile,setCourses,setProfiles,setProfile,setCourse } = profileSlice.actions;  
export default profileSlice.reducer;