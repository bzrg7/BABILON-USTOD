import { RxAvatar } from "react-icons/rx";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Container, Image } from "react-bootstrap";

export default function AvatarIcon() {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem("data"))?.user?.profile || {};
  });

  useEffect(() => {
    const handleStorageChange = () => {
      setUser(JSON.parse(localStorage.getItem("data"))?.user?.profile || {});
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  return (
    <Container
      className="d-flex align-items-center justify-content-center"
      style={{ width: "50px", height: "50px", cursor: "pointer" }}
      onClick={() => navigate("/profile")}
    >
      {user?.image ? (
        <Image
          src={user.image}
          alt="User Avatar"
          roundedCircle
          style={{ width: "50px", height: "50px", objectFit: "cover" }}
        />
      ) : (
        <RxAvatar size={50} />
      )}
    </Container>
  );
}
