import { FaClock, FaBook, FaStar } from "react-icons/fa";
import RatingStars from "../../components/set-rating/set-rating";
import styles from "./course-by-id.module.css";

export default function CourseStats({ 
  course, 
  starsShow, 
  setStarsShow, 
  user, 
  theme 
}) {
  return (
    <div className={`d-flex gap-2 align-items-center ${styles.courseStatsRow}`}>
      <div className={styles.statItem}>
        <FaClock className={styles.statIcon} />
        <span>{course.duration} часов</span>
      </div>
      <div className={styles.statItem}>
        <FaBook className={styles.statIcon} />
        <span>{course.sectionsCount} разделов</span>
      </div>
      <div className={styles.statItem}>
        {starsShow ? (
          <span
            onMouseEnter={() => setStarsShow(false)}
            className="d-flex align-items-center"
          >
            <FaStar className={styles.statIcon} />
            <span>{course.average_rating || 0}</span>
          </span>
        ) : (
          <span onMouseLeave={() => setStarsShow(true)}>
            <RatingStars
              totalStars={5}
              userId={user.id}
              courseId={course.id}
            />
          </span>
        )}
      </div>
    </div>
  );
}