import { Link } from "react-router-dom";  
import "./reg.css"; // Ensure your styles are set appropriately  
import React, { useState } from "react";  
import axios from "axios";  
import { ToastContainer, toast } from 'react-toastify';  
import 'react-toastify/dist/ReactToastify.css';  

export default function Registration() {  
  const [formData, setFormData] = useState({  
    userName: "",  
    fullName: "",  
    email: "",  
    password: "",  
    confirmPassword: "",  
  });  

  const handleInputChange = (event) => {  
    const { name, value } = event.target;  
    setFormData((prevData) => ({  
      ...prevData,  
      [name]: value,  
    }));  
  };  

  const handleSubmit = (event) => {  
    event.preventDefault();  

    if (formData.password !== formData.confirmPassword) {  
      toast.error("Пароли не совпадают!"); 
      return;  
    }  

    axios.post('https://youtalok-ustod-api-a728.twc1.net/api/add', {  
      username: formData.userName,  
      full_name: formData.fullName,  
      email: formData.email,  
      password: formData.password,  
      role: "user",  
    })  
    .then(response => {  
      if (response.data.message === "User already exists") {  
        toast.error("Этот пользователь уже зарегистрирован! Пожалуйста, войдите."); 
      } else {  
        toast.success("Регистрация прошла успешно! Пожалуйста, войдите."); 
      }  
    })  
    .catch(error => {  
      console.error("Ошибка при отправке данных:", error);  
      toast.error("Произошла ошибка. Пожалуйста, попробуйте снова."); 
    });  
  };  

  return (  
    <div className="body">  
      <div className="card">  
        <h2 className="title">Создайте свой аккаунт</h2>  
        
        <form onSubmit={handleSubmit}>  
          <input  
            type="text"  
            name="userName"  
            className="form-control input"  
            placeholder="Введите свой username"  
            value={formData.userName}  
            onChange={handleInputChange}  
            required  
          />  
          <input  
            type="text"  
            name="fullName"  
            className="form-control input"  
            placeholder="Введите ФИО"  
            value={formData.fullName}  
            onChange={handleInputChange}  
            required  
          />  
          <input  
            type="email"  
            name="email"  
            className="form-control input"  
            placeholder="Введите свою почту"  
            value={formData.email}  
            onChange={handleInputChange}  
            required  
          />  
          <input  
            type="password"  
            name="password"  
            className="form-control input"  
            placeholder="Введите свой пароль"  
            value={formData.password}  
            onChange={handleInputChange}  
            required  
          />  
          <input  
            type="password"  
            name="confirmPassword"  
            className="form-control input"  
            placeholder="Повторно введите свой пароль"  
            value={formData.confirmPassword}  
            onChange={handleInputChange}  
            required  
          />  
          <button type="submit" className="button">  
            Зарегистрироваться  
          </button>  
        </form>  
        <p className="footer">  
          Уже есть аккаунт? <Link to={"/login"}>Войти</Link>  
        </p>  
      </div>  
      <ToastContainer position="top-center" />  
    </div>  
  );  
}