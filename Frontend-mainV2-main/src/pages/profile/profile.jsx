import React, { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  ListGroup,
  Form,
  Button,
} from "react-bootstrap";
import styles from "./profile.module.css";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setProfile } from "../../store/reducers/profile-slice/profile-slice";
import { FaUser, FaTrophy, FaSignOutAlt, FaBook, FaChalkboardTeacher, FaArrowRight, FaExclamationCircle, FaSearch } from "react-icons/fa";
import axios from "axios";
import { motion } from "framer-motion";
import Compressor from "compressorjs";
import ProfileApi from "../../api/profile/profile";
import defimage from "../../assets/img/default-image.jpg"

function UserProfile() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [userData, setUserData] = useState(null);
  const [activeSection, setActiveSection] = useState("ProfileSettings");
  const [loading, setLoading] = useState(true);
  const [updatedUserData, setUpdatedUserData] = useState({});
  const { courses, profiles, profile } = useSelector((store) => store.profile);

  useEffect(() => {
    const storedData = localStorage.getItem("data");
    if (storedData) {
      try {
        const parsedData = JSON.parse(storedData);
        setUserData(parsedData.user.profile);
      } catch (error) {
        console.error("Failed to parse localStorage data:", error);
      }
    }
    setLoading(false);
  }, []);

  const handleUpdateProfile = async () => {
    if (!userData?.id) {
      alert("User ID not found.");
      return;
    }

    let imageBase64 = updatedUserData.image || userData.image || "";

    if (updatedUserData.image instanceof File) {
      try {
        imageBase64 = await new Promise((resolve, reject) => {
          new Compressor(updatedUserData.image, {
            quality: 0.6,
            maxWidth: 500,
            maxHeight: 500,
            success(result) {
              const reader = new FileReader();
              reader.onloadend = () => resolve(reader.result);
              reader.readAsDataURL(result);
            },
            error(err) {
              reject(err);
            },
          });
        });
      } catch (error) {
        console.error("Ошибка при сжатии изображения:", error);
        alert("Ошибка при обработке изображения");
        return;
      }
    }

    const updatedData = {
      id: userData.id,
      username: updatedUserData.username || userData.username,
      age: updatedUserData.age || userData.age,
      gender: updatedUserData.gender || userData.gender,
      full_name: updatedUserData.full_name || userData.full_name,
      phone_number: updatedUserData.phone_number || userData.phone_number,
      address: updatedUserData.address || userData.address,
      image: imageBase64,
    };

    try {
      const response = await axios.put(
        "https://youtalok-ustod-api-a728.twc1.net/api/updateProfile",
        updatedData,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (response.status === 200) {
        alert("Profile updated successfully!");
        dispatch(setProfile(response.data));
        console.log("Profile updated:", response.data);
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Failed to update profile");
    }
  };

  const resultProfile = userData
    ? profiles.find(
        (el) =>
          el?.userName === userData?.userName && el?.email === userData?.email
      )
    : null;

  useEffect(() => {
    if (resultProfile) {
      dispatch(setProfile(resultProfile));
    }
  }, [dispatch, resultProfile]);

  const resultCourses =
    resultProfile?.courses
      ?.map((courseId) => courses.find((course) => course.id === courseId))
      .filter(Boolean) || [];

  const handleLogout = () => {
    localStorage.removeItem("data");
    navigate("/");
    setUserData(null);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUpdatedUserData({ ...updatedUserData, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const renderContent = () => {
    switch (activeSection) {
      case "ProfileSettings":
        return (
          <Card className={`${styles.card} w-100`}>
            <Card.Body className={styles.cardBody}>
              <h4 className="mb-3 text-yellow">Настройки профиля</h4>

              <Form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleUpdateProfile();
                }}
              >
                <Form.Group controlId="formUsername">
                  <Form.Label>Имя пользователя</Form.Label>
                  <Form.Control
                    type="text"
                    value={resultProfile?.username || ""}
                    readOnly
                    className={styles.formControl}
                  />
                </Form.Group>
                <Form.Group controlId="formFullName">
                  <Form.Label>Полное имя</Form.Label>
                  <Form.Control
                    type="text"
                    value={updatedUserData.full_name || ""}
                    onChange={(e) =>
                      setUpdatedUserData({
                        ...updatedUserData,
                        full_name: e.target.value,
                      })
                    }
                    className={styles.formControl}
                  />
                </Form.Group>
                <Form.Group controlId="formAge">
                  <Form.Label>Возраст</Form.Label>
                  <Form.Control
                    type="number"
                    value={updatedUserData.age || ""}
                    onChange={(e) =>
                      setUpdatedUserData({
                        ...updatedUserData,
                        age: e.target.value,
                      })
                    }
                    className={styles.formControl}
                  />
                </Form.Group>
                <Form.Group controlId="formGender">
                  <Form.Label>Пол</Form.Label>
                  <Form.Control
                    as="select"
                    value={updatedUserData.gender || "male"}
                    onChange={(e) =>
                      setUpdatedUserData({
                        ...updatedUserData,
                        gender: e.target.value,
                      })
                    }
                    className={styles.formControl}
                  >
                    <option value="male">Мужской</option>
                    <option value="female">Женский</option>
                  </Form.Control>
                </Form.Group>
                <Form.Group controlId="formPhone">
                  <Form.Label>Номер телефона</Form.Label>
                  <Form.Control
                    type="text"
                    value={updatedUserData.phone_number || ""}
                    onChange={(e) =>
                      setUpdatedUserData({
                        ...updatedUserData,
                        phone_number: e.target.value,
                      })
                    }
                    className={styles.formControl}
                  />
                </Form.Group>
                <Form.Group controlId="formAddress">
                  <Form.Label>Адрес</Form.Label>
                  <Form.Control
                    type="text"
                    value={updatedUserData.address || ""}
                    onChange={(e) =>
                      setUpdatedUserData({
                        ...updatedUserData,
                        address: e.target.value,
                      })
                    }
                    className={styles.formControl}
                  />
                </Form.Group>
                <Form.Group controlId="formImage">
                  <Form.Label>Аватарка</Form.Label>
                  <Form.Control
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className={styles.formControl}
                  />
                  {updatedUserData.image && (
                    <img
                      src={updatedUserData.image || "/placeholder.svg"}
                      alt="Profile Preview"
                      className={`img-thumbnail mt-2 ${styles.profileBadge}`}
                    />
                  )}
                </Form.Group>
                <Button
                  variant="primary"
                  type="submit"
                  className={`mt-2 ${styles.btn}`}
                >
                  Сохранить изменения
                </Button>
              </Form>
            </Card.Body>
          </Card>
        );

      case "Courses":
        return (
          <Card className={`${styles.card} w-100`}>
            <Card.Body className={styles.cardBody}>
              <h4 className="mb-4 text-primary">Избранные курсы</h4>
              <Row>
                {resultCourses.length > 0 ? (
                  resultCourses.map((course, index) => (
                    <Col md={6} className="mb-4" key={index}>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <Card className={`${styles.courseCard} shadow-sm`}>
                          <Card.Img
                            variant="top"
                            src={course.thumbnail || defimage }
                            alt={course.course_name}
                            className={styles.courseImage}
                          />
                          <Card.Body>
                            <Card.Title className="fw-bold">
                              {course.title || "Заголовок курса"}
                            </Card.Title>
                            <Card.Text className="text-muted">
                              <FaBook className="me-2" />
                              {course.description.slice(0,64)+".." ||
                                "Описание курса отсутствует."}
                            </Card.Text>
                            <Card.Text className="text-muted">
                              <FaChalkboardTeacher className="me-2" />
                              Инструктор: {course.instructor_name || "N/A"}
                            </Card.Text>
                            <Button
                              variant="primary"
                              onClick={() => navigate(`/course/${course.id}`)}
                              className="w-100"
                            >
                              <FaArrowRight className="me-2" />
                              Перейти к курсу
                            </Button>
                          </Card.Body>
                        </Card>
                      </motion.div>
                    </Col>
                  ))
                ) : (
                  <Col>
                    <Card
                      className={`${styles.card} border-danger text-center py-4`}
                    >
                      <FaExclamationCircle
                        className="text-danger mb-3"
                        size={48}
                      />
                      <h5 className="text-danger">Курсы отсутствуют</h5>
                      <p className="text-muted">
                        Вы пока не записаны ни на один курс.
                      </p>
                      <Button
                        variant="outline-primary"
                        onClick={() => navigate("/")}
                      >
                        <FaSearch className="me-2" />
                        Найти курсы
                      </Button>
                    </Card>
                  </Col>
                )}
              </Row>
            </Card.Body>
          </Card>
        );

      case "Achievements":
        return (
          <Card className={`${styles.card} w-100`}>
            <Card.Body className={styles.cardBody}>
              <h4 className="mb-3 text-primary">Достижения</h4>
              <Row className="g-3">
                {[1, 2, 3, 4].map((badge) => (
                  <Col key={badge} xs={6} sm={3}>
                    <div className="text-center">
                      <img
                        src="https://via.placeholder.com/150"
                        alt={`Badge ${badge}`}
                        className={`mb-2 ${styles.profileBadge}`}
                      />
                      <p className="mb-0">Награды {badge}</p>
                    </div>
                  </Col>
                ))}
              </Row>
            </Card.Body>
          </Card>
        );

      default:
        return (
          <Card className={`${styles.card} w-100`}>
            <Card.Body className={styles.cardBody}>
              <h4 className="text-primary">
                Выберите секцию для просмотра контента.
              </h4>
            </Card.Body>
          </Card>
        );
    }
  };

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <p>Загрузка профиля...</p>
        <Button variant="primary" onClick={handleLogout} className={styles.btn}>
          Тестовый вход
        </Button>
      </Container>
    );
  }

  const AvatarIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="50"
      height="50"
      fill="currentColor"
      className="bi bi-person-circle"
      viewBox="0 0 16 16"
    >
      <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0" />
      <path
        fillRule="evenodd"
        d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1"
      />
    </svg>
  );

  return (
    <Container
      fluid
      className="py-5 d-flex justify-content-center align-items-start min-vh-100"
    >
      <Row className="w-100" style={{ maxWidth: "1200px" }}>
        <Col lg={4} xl={3} className="mb-4">
          <Card className={`${styles.card} w-100`}>
            <Card.Body className={styles.cardBody}>
              <div className="text-center mb-4">
                <div className={styles.profileAvatar}>
                  <img
                    src={
                      profile?.image ? (
                        profile?.image
                      ) : (
                        <p className="w">
                          <AvatarIcon />
                        </p>
                      )
                    }
                    alt="Profile Picture"
                  />
                </div>
                <h4 className="pt-2 mb-0">
                  {profile?.full_name || "Полное имя"}
                </h4>
                <h6 className="text-muted">
                  {profile?.role === "user"
                    ? "Начинающий разработчик"
                    : resultProfile?.role || "Роль не определена"}
                </h6>
              </div>
              <ListGroup variant="flush">
                <ListGroup.Item
                  action
                  className={`d-flex align-items-center py-3 ${styles.listItem}`}
                  onClick={() => setActiveSection("ProfileSettings")}
                >
                  <FaUser className="me-3" /> Настройки профиля
                </ListGroup.Item>
                <ListGroup.Item
                  action
                  className={`d-flex align-items-center py-3 ${styles.listItem}`}
                  onClick={() => setActiveSection("Courses")}
                >
                  <FaBook className="me-3" /> Избранные
                </ListGroup.Item>
                <ListGroup.Item
                  action
                  className={`d-flex align-items-center py-3 ${styles.listItem}`}
                  onClick={() => setActiveSection("Achievements")}
                >
                  <FaTrophy className="me-3" /> Достижения
                </ListGroup.Item>
                <ListGroup.Item
                  action
                  className={`d-flex align-items-center py-3 ${styles.listItem} ${styles.logoutItem}`}
                  onClick={handleLogout}
                >
                  <FaSignOutAlt className="me-3" /> Logout
                </ListGroup.Item>
              </ListGroup>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={8} xl={9}>
          {renderContent()}
        </Col>
      </Row>
      <ProfileApi/>
    </Container>
  );
}

export default UserProfile;
