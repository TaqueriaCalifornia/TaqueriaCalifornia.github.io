import { render } from "preact";
import { TaqueriaSite } from "./TaqueriaSite";
import "./globals.css";
import "./christmas.css";

const root = document.getElementById("root");

if (!root) {
  throw new Error("Site root was not found.");
}

render(<TaqueriaSite />, root);
