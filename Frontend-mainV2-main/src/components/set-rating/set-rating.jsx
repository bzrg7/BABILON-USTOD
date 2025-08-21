import React, { useEffect, useState } from "react";  
import { FaStar } from "react-icons/fa";  
import styles from "./set-rating-style.module.css";  
import axios from "axios";  
import { toast, ToastContainer } from 'react-toastify';  
import 'react-toastify/dist/ReactToastify.css';  

async function addRating(data) {  
  try {  
    await axios.post(  
      "https://youtalok-ustod-api-a728.twc1.net/api/rateCourse",  
      data  
    );  
    return true;
  } catch (error) {  
    console.error(error);  
    return false; 
  }  
}  

export default function RatingStars({  
  totalStars = 5,  
  onRate,  
  userId,  
  courseId,  
}) {  
  const [hovered, setHovered] = useState(0);  
  const [selected, setSelected] = useState(0);  

  const handleClick = async (rating) => {  
    setSelected(rating);  
    if (onRate) onRate(rating);  

    const data = {  
      course_id: courseId,  
      user_id: userId,  
      rating: rating,  
    };  
    
    const success = await addRating(data);  
    if (success) {  
      toast.success("Ваш рейтинг успешно отправлен!");
    } else {  
      toast.error("Ошибка при отправке рейтинга. Пожалуйста, попробуйте снова."); 
    }  
  };  

  return (  
    <>  
      <div className={styles.ratingContainer}>  
        {[...Array(totalStars)].map((_, index) => {  
          const rating = index + 1;  
          return (  
            <FaStar  
              key={rating}  
              size={20}  
              className={styles.star}  
              color={rating <= (hovered || selected) ? "black" : "#e4e5e9"}  
              onMouseEnter={() => setHovered(rating)}  
              onMouseLeave={() => setHovered(0)}  
              onClick={() => handleClick(rating)}  
            />  
          );  
        })}  
      </div>  
      <ToastContainer time="5000" position="top-right" /> 
    </>  
  );  
}