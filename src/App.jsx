import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Nav from "./Nav";
import Note from "./Note";
import Button from "./Button";



import React from 'react'

function App() {
  return (
    <div>
      <Nav/> 
      <Note/>
      <Button/>
    </div>
  )
}

export default App

