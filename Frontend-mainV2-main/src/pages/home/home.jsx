
import { useDispatch } from 'react-redux';
import { Carousel } from './../../components/carousel/carousel';
import Courses from "./../../components/courses/courses"
import { useEffect } from 'react';
import axios from 'axios';
import { setCourses, setProfiles } from '../../store/reducers/profile-slice/profile-slice';
import Memorial from '../../components/memorial/memorial';

export default function Home() {
   
    return <>
    
        <Carousel></Carousel>
        <Courses></Courses>
        {/* <Memorial/> */}
      
    </>
}