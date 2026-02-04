import { Component } from "react";
import { Card } from "react-bootstrap";
import "./SingleBook.css";

class SingleBook extends Component {
  state = { selected: false };

  toggle = () => {
    this.setState({
      selected: !this.state.selected,
    });
  };

  render() {
    return (
      <Card
        onClick={this.toggle}
        style={{
          border: this.state.selected ? "3px solid red" : "none",
        }}
      >
        <Card.Img src={this.props.book.img} />
        <Card.Title>{this.props.book.title}</Card.Title>
      </Card>
    );
  }
}

export default SingleBook;
