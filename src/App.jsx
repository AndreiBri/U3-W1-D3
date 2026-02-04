import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import MyNav from "./components/MyNav";
import Home from "./components/Home";
import MyAllert from "./components/MyAlert";
import Fantasy from "./data/fantasy.json";
import BookList from "./components/BookList";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <MyNav title="EpiBooks" />
      <MyAllert />
      <BookList books={Fantasy.slice(0, 50)} />
      <hr />
      <h2 className="text-center my-4">Other Fantasy Books</h2>
      <Home />
      <Footer />
    </>
  );
}

export default App;
