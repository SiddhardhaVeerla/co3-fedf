import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import Propsdemo from './assets/Propsdemo'
//import Count from './Count'
//import App from './App.jsx'
//import React, { useState } from "react";
//import StateObjectDemo from './StateObjectDemo.jsx'
//import StateObjectDemo from './StateObjectDemo.jsx'
//import ListRender from './ListRender.jsx'
//import TimerDemo from './TimerDemo'
//import ChildToParent from './ChildToParent.jsx'
//import Reusable from './Reusable.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Reusable/>
  </StrictMode>
)
