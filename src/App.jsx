import React from "react";
import A from "./components/A";
import State from "./components/State";
import Reg from "./pages/Reg";
import Home from "./pages/Home";
import Nav from "./components/Nav";
import Log from "./pages/Log";

import { BrowserRouter, Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
("react-router-dom");
const App = () => {
  return (
    <>
      <BrowserRouter>
      <Nav/>
        <Routes>
          <Route path={"/register"} element={<Reg />} />
          <Route path={"/"} element={   <Home/>} />
          <Route path={"/LOGIN"} element={  <Log/>} />
        </Routes>
        <Footer/>
      </BrowserRouter>
    </>
  );
};

export default App;
