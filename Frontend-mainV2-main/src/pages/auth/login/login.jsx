import { Link, useNavigate } from "react-router-dom";  
import "./login.css";  
import React, { useState } from "react";  
import axios from "axios";  
import { ToastContainer, toast } from 'react-toastify';  
import 'react-toastify/dist/ReactToastify.css';  

export default function Login() {  
  const [formData, setFormData] = useState({  
    username: "",  
    password: "",  
  });  
  const [isAuthenticated, setIsAuthenticated] = useState(false);  
  const navigate = useNavigate();  

  const handleInputChange = (event) => {  
    const { name, value } = event.target;  
    setFormData((prevData) => ({  
      ...prevData,  
      [name]: value,  
    }));  
  };  

  const handleSubmit = (event) => {  
    event.preventDefault();  
    axios  
      .post("https://youtalok-ustod-api-a728.twc1.net/api/login", {  
        username: formData.username,  
        password: formData.password,  
      })  
      .then((response) => {  
        localStorage.setItem("data", JSON.stringify(response.data));  
        if (response.data.message === "Успешный вход") {  
          setIsAuthenticated(true);  
          toast.success("Успешный вход!"); 
          setTimeout(() => {  
            navigate("/");  
          }, 1000);  
        } else {  
          toast.error(response.data.message); 
        }  
      })  
      .catch((error) => {  
        toast.error("Ошибка входа");
      });  
  };  

  return (  
    <div className="body">  
      <div className="card">  
        <h2 className="title">Войдите в свой аккаунт</h2>  
        {!isAuthenticated ? (  
          <form onSubmit={handleSubmit}>  
            <input  
              type="text"  
              name="username"  
              className="form-control input"  
              placeholder="Введите свой username"  
              value={formData.username}  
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
            <button type="submit" className="button">  
              Войти  
            </button>  
          </form>  
        ) : (  
          <p>Вы вошли в свой аккаунт!</p>  
        )}  
        <p className="footer">  
          Не зарегестрированы? <Link to={"/register"}>Регистрация</Link>  
        </p>  
      </div>  
      <ToastContainer position="top-center" /> 
    </div>  
  );  
}