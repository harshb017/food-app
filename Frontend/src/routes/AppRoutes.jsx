import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import AddUser from '../pages/AddUser'
import UserLogin from '../pages/UserLogin'
import PartnerAdd from '../pages/PartnerAdd'
import PartnerLogin from '../pages/PartnerLogin'
import Home from '../general/Home'
import Createfood from '../general/Createfood'

const AppRoutes = () => {
  return (
   <Router>
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/user/add" element={<AddUser />} />
        <Route path="/user/login" element={<UserLogin />} />
        <Route path="/partner/add" element={<PartnerAdd />} />
        <Route path="/partner/login" element={<PartnerLogin />} />\
        <Route path="/Createfood" element={<Createfood />} />

    </Routes>
   </Router>
  )
}

export default AppRoutes
