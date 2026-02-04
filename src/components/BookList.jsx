import { Component } from "react";
import SingleBook from "./SingleBook";
import { Row, Col, Container, Form } from "react-bootstrap";

class BookList extends Component {
  state = {
    search: "",
  };

  render() {
    const { search } = this.state;
    const { books } = this.props;

    let booksToShow;

    if (search === "") {
      booksToShow = books.slice(0, 10);
    } else {
      booksToShow = books.filter((book) => {
        return book.title.toLowerCase().includes(search.toLocaleLowerCase());
      });
    }

    return (
      <Container>
        <h1 className="text-center">Welcome to Epibook!</h1>
        <Form.Control
          type="text"
          placeholder="Search books"
          className="mt-3 mb-5"
          value={this.state.search}
          onChange={(e) => {
            this.setState({
              search: e.target.value,
            });
          }}
        />
        <Row className="justify-content-center mt-3 h-50">
          {booksToShow.map((book) => (
            <Col className="text-center g-2" xs={12} md={3} key={book.asin}>
              <SingleBook book={book} />
            </Col>
          ))}
        </Row>
      </Container>
    );
  }
}

export default BookList;
