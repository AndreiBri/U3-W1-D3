import { useState } from "react";
import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";

function MyAlert() {
  const [show, setShow] = useState(true);

  return (
    <>
      <Alert show={show} variant="success">
        <Alert.Heading className="text-center">My Fantasy Ebook</Alert.Heading>
        <p className="text-center">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos voluptates fuga dolores ex, iusto ipsum necessitatibus repellendus debitis facilis, quia
          distinctio velit tempora. Voluptatem soluta illum sed optio exercitationem culpa!
        </p>
        <hr />
        <div className="d-flex justify-content-end">
          <Button onClick={() => setShow(false)} variant="outline-success">
            Close me
          </Button>
        </div>
      </Alert>

      {!show && (
        <Button onClick={() => setShow(true)} className="mt-2" id="allertbtn">
          Show Alert
        </Button>
      )}
    </>
  );
}

export default MyAlert;
