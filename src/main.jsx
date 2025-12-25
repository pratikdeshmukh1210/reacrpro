
import { createRoot } from "react-dom/client";
import AppRouter from "./router/AppRouter";
import "./index.css";
import { Provider } from "react-redux";
import {Store} from './store/AppStore'

createRoot(document.getElementById("root")).render(
  <Provider store={Store}>
    <AppRouter />
  </Provider>
);
