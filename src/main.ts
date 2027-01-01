import "./styles/base-and-menu.css";
import "./styles/play.css";
import "./styles/primer.css";
import "./styles/circuit.css";
import "./styles/lines.css";
import "./styles/outcomes.css";
import "./styles/why-kettle.css";
import "./styles/dark.css";
import { initTheme } from "./ui/theme";
import { startRouter } from "./ui/router";

initTheme();
startRouter(document.getElementById("app")!);
