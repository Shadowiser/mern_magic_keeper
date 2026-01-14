import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Create from "./pages/Create";
import Delete from "./pages/Delete";
import Edit from "./pages/Edit";
import ShowDetails from "./pages/ShowDetails";
import { Toaster } from "react-hot-toast";
const App = () => {
  return (
    <>
      <Toaster />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/artefacts" element={<Create />} />
        <Route path="/artefacts/delete/:id" element={<Delete />} />
        <Route path="/artefacts/edit/:id" element={<Edit />} />
        <Route path="/artefacts/details/:id" element={<ShowDetails />} />
      </Routes>
    </>
  );
};

export default App;
