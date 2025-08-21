import { FaUser } from "react-icons/fa";
import styles from "./course-by-id.module.css";

export default function InstructorInfo({ instructorName, theme }) {
  return (
    <div className="d-flex align-items-center gap-2 mt-3">
      <p className="m-0">Инструктор:</p>
      <div className="d-flex align-items-center">
        <FaUser className={styles.instructorIcon} />
        <span>{instructorName}</span>
      </div>
    </div>
  );
}