import React from "react";
import { Provider } from "react-redux";
import { store } from "./app/store.js";
import ReactDOM from "react-dom/client";
import { CustomProvider } from "rsuite";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "rsuite/dist/rsuite.css";
import "./index.css";
import { AuthProvider } from "./context/AuthContext.jsx";

const rootElement = document.getElementById("root");
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <BrowserRouter>
      <Provider store={store}>
        <CustomProvider theme="dark">
          <AuthProvider>
          <App />
          </AuthProvider>
        </CustomProvider>
        </Provider>
      </BrowserRouter>
    </React.StrictMode>,
  );
}
