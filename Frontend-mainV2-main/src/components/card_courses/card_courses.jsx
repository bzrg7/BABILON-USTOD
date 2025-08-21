import { Button, Card } from "react-bootstrap";

export default function CoursesCard({ title, progress }) {
    return <>
        <Card className="shadow">
            <Card.Body>
                <Card.Title>{title}</Card.Title>
                <Card.Text>Прогресс: {progress}</Card.Text>
                <Button variant="primary" className="me-2">Resume</Button>
                <Button variant="primary">Подробности</Button>
            </Card.Body>
        </Card>
    </>
}