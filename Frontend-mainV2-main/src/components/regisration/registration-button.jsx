import { Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';


export default function RegistrationButton(){
  const navigate = useNavigate();

  return (
    <Button
      variant="outline-primary"
      size="sm"
      onClick={() => navigate("/register")}
      className="ms-2"
    >
      Регистрация
    </Button>
  )
}
