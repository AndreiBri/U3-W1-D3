import { Container, Row, Col, Carousel } from "react-bootstrap";
import MyBooks from "./MyBooks";
import Fantasy from "../data/fantasy.json";

const Home = function () {
  return (
    <Container>
      <Row className="justify-content-center mt-3 g-3 h-50">
        {Fantasy.slice(20, 40).map((book) => {
          return (
            <Col className="text-center" xs={12} md={3} key={book.asin}>
              {/* inizio card */}
              <MyBooks img={book.img} title={book.title} price={book.price} />
              {/* fine card */}
            </Col>
          );
        })}
      </Row>
    </Container>
  );
};

export default Home;
