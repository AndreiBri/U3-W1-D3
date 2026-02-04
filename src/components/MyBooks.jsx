import Card from "react-bootstrap/Card";
import "./MyBooks.css";

function MyBooks({ img, title, price }) {
  return (
    <Card>
      <Card.Img variant="top" src={img} />
      <Card.Body className="d-flex flex-column justify-content-between ">
        <Card.Title>{title}</Card.Title>
        <Card.Text>{price}€</Card.Text>
      </Card.Body>
    </Card>
  );
}

export default MyBooks;
