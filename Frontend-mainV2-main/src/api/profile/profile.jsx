import axios from "axios";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setCourses, setProfiles } from "../../store/reducers/profile-slice/profile-slice";

 export default function ProfileApi(){
    const dispatch=useDispatch()
    useEffect(()=>{
         async function getCourses() {
             try {
                 const {data}=await axios.get("https://youtalok-ustod-api-a728.twc1.net/api/courses")
                 
                 dispatch(setCourses(data))
             } catch (error) {
                 console.error(error);
                 
             }
         }
         async function getProfiles() {
             try {
                 const {data}=await axios.get("https://youtalok-ustod-api-a728.twc1.net/api/profile")
                 
                 dispatch(setProfiles(data))
             } catch (error) {
                 console.error(error);
                 
             }
         }
    getCourses()  
    getProfiles()   
    },[])
 } 