import { Accordion, Card } from "react-bootstrap";
import styles from "./course-by-id.module.css";

export default function CourseCurriculum({ sections, lessonsBySection, theme }) {
  return (
    <Card className="mb-4 shadow">
      <Card.Body>
        <h3>Учебный план</h3>
        {sections.length > 0 ? (
          <Accordion defaultActiveKey="0">
            {sections.map((section, index) => (
              <Accordion.Item
                eventKey={index.toString()}
                key={section.id}
                className={styles.accordionItem}
              >
                <Accordion.Header>{section.title}</Accordion.Header>
                <Accordion.Body>
                  {lessonsBySection[section.id]?.length > 0 ? (
                    <ul className={styles.lessonList}>
                      {lessonsBySection[section.id].map((lesson) => (
                        <li
                          key={lesson.id}
                          className={styles.lessonItem}
                        >
                          {lesson.title}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>Уроки отсутствуют</p>
                  )}
                </Accordion.Body>
              </Accordion.Item>
            ))}
          </Accordion>
        ) : (
          <p>Разделы отсутствуют</p>
        )}
      </Card.Body>
    </Card>
  );
}