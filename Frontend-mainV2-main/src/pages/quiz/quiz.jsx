import { useEffect, useState } from "react"
import { Quiz } from "../../components/quiz/quiz"
import axios from "axios"
import styles from "./quiz.module.css"
import { motion } from "framer-motion"
import { useSelector } from "react-redux"

export default function PageQuiz() {
  const [data, setData] = useState([])
  const [card, setCard] = useState(false)
  const [question, setQuestion] = useState("")
  const {mode:theme}=useSelector((store)=>store.mode)

  useEffect(() => {
    async function quizData() {
      try {
        const { data } = await axios.get("https://youtalok-ustod-api-a728.twc1.net/api/quiz/get")

        const jsQuestions = data
          .filter(
            (subject) =>
              subject.subject_name.toLowerCase().includes("javascript") ||
              subject.subject_name.toLowerCase().includes("js"),
          )
          .flatMap((subject) => subject.questions)

        const jsSubject = {
          subject_id: "combined-js",
          subject_name: "JavaScript",
          questions: jsQuestions,
        }

        const updatedData = data.filter(
          (subject) =>
            !subject.subject_name.toLowerCase().includes("javascript") &&
            !subject.subject_name.toLowerCase().includes("js"),
        )
        updatedData.unshift(jsSubject)

        setData(updatedData)
      } catch (error) {
        console.error(error)
      }
    }
    quizData()
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  }

  return (
    <div className={styles.quizPage}>
      <motion.div className={styles.content} variants={containerVariants} initial="hidden" animate="visible">
        <motion.h2 className={styles.pageTitle} variants={itemVariants}>
          Выберите тему для тестирования
        </motion.h2>
        <motion.div className={styles.subjectButtons} variants={itemVariants}>
          {data.map((el, i) => (
            <motion.div key={el.subject_id || i} variants={itemVariants}>
              <button
                onClick={() => {
                  setCard(true)
                  setQuestion(el)
                }}
                className={theme === "light" ? styles.subjectButtonLight : styles.subjectButton}
              >
                {el.subject_name}
              </button>
            </motion.div>
          ))}
        </motion.div>
        <div className={styles.quizContainer}>
          {card && <Quiz title={question.subject_name} questions={question.questions} />}
        </div>
      </motion.div>
    </div>
  )
}

