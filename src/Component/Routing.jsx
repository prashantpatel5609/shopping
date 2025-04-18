import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Card from './Card'
import Detail from './Detail'
const Routing = () => {
  return (
    <Routes>
      <Route path="/" element={<Card />} />
      <Route path="/detail/:id" element={<Detail />} />
    </Routes>
  );
}

export default Routing
