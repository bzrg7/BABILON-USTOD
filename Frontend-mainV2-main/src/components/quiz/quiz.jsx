"use client"

import React, { useState } from "react"
import { Container, Card, Button, ProgressBar, Alert } from "react-bootstrap"
import { motion } from "framer-motion"
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa"
import styles from "./quiz-style.module.css"
import { useSelector } from "react-redux"

export const Quiz = ({ questions, title }) => {
  const [current, setCurrent] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)
   const {mode:theme}=useSelector((store)=>store.mode)
  const handleAnswerSelect = (index) => {
    setSelectedAnswer(index)
  }

  const handleNextQuestion = () => {
    if (questions[current].answers[selectedAnswer].is_correct) {
      setScore(score + 1)
    }

    if (current + 1 < questions.length) {
      setCurrent(current + 1)
      setSelectedAnswer(null)
    } else {
      setShowResult(true)
    }
  }

  const resetQuiz = () => {
    setCurrent(0)
    setSelectedAnswer(null)
    setScore(0)
    setShowResult(false)
  }

  const progress = ((current + 1) / questions.length) * 100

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
    <Container className="mt-4">
      <motion.div className={styles.quizContainer} variants={containerVariants} initial="hidden" animate="visible">
        <Card className={theme=="dark"?styles.quizCard:styles.quizCardLight}>
          <Card.Header className={styles.quizHeader} as="h5">
            {title}
          </Card.Header>
          <Card.Body>
            {!showResult ? (
              <>
                <motion.div variants={itemVariants}>
                  <Card.Title className={styles.quizTitle}>
                    Question {current + 1} of {questions.length}
                  </Card.Title>
                  <ProgressBar
                    now={progress}
                    label={`${Math.round(progress)}%`}
                    className={`mb-3 ${styles.progressBar}`}
                  />
                  <Card.Text className={styles.quizQuestion}>{questions[current].question_text}</Card.Text>
                </motion.div>
                {questions[current].answers.map((answer, index) => (
                  <motion.div key={answer.answer_id} variants={itemVariants}>
                    <Button
                      variant={selectedAnswer === index ? "primary" : "outline-primary"}
                      className={`${styles.answerButton} m-2`}
                      onClick={() => handleAnswerSelect(index)}
                    >
                      {answer.answer_text}
                    </Button>
                  </motion.div>
                ))}
                <motion.div className="mt-3" variants={itemVariants}>
                  <Button
                    variant="success"
                    onClick={handleNextQuestion}
                    disabled={selectedAnswer === null}
                    className={styles.nextButton}
                  >
                    {current + 1 === questions.length ? "Finish Quiz" : "Continue"}
                  </Button>
                </motion.div>
              </>
            ) : (
              <motion.div variants={itemVariants}>
                <Alert variant="success" className={styles.resultAlert}>
                  <Alert.Heading>Quiz Completed!</Alert.Heading>
                  <p>
                    Your score: {score} out of {questions.length}
                  </p>
                  <div className={styles.scoreIcons}>
                    {[...Array(questions.length)].map((_, index) =>
                      index < score ? (
                        <FaCheckCircle key={index} className={styles.correctIcon} />
                      ) : (
                        <FaTimesCircle key={index} className={styles.incorrectIcon} />
                      ),
                    )}
                  </div>
                  <hr />
                  <div className="d-flex justify-content-end">
                    <Button onClick={resetQuiz} variant="outline-success" className={styles.resetButton}>
                      Начать сначало
                    </Button>
                  </div>
                </Alert>
              </motion.div>
            )}
          </Card.Body>
        </Card>
      </motion.div>
    </Container>
  )
}

