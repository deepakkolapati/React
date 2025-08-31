import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import pizzaData from "./data";
import "./index.css";

function Pizza(props) {
  return (
    <div>
      <h1>{props.name}</h1>
      <h2>{props.ingredients}</h2>
      <img src={props.photoName} alt="hii" />
    </div>
  );
}

function Header() {
  return (
    <header className="header">
      <h1 className="header">Fast React Pizza .Co</h1>
    </header>
  );
}

function Menu() {
  return (
    <menu className="menu">
      <h2>Our Menu</h2>
      <ul className="pizzas">
        {pizzaData.map((pizza, index) => (
          <Pizza key={index} {...pizza} />
        ))}
      </ul>
    </menu>
  );
}

function Footer() {
  return (
    <footer>{new Date().toLocaleTimeString()}. We're Currently open</footer>
  );
}

function App() {
  return (
    <div className="container">
      <Header />
      <Menu />
      <Footer />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
