import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter, Routes, Route } from "react-router";
import About from './Pages/About';
import Contact from './Pages/Contact';
import Services from './Pages/Services';
import User from './Pages/User'
import Products from './Pages/Products';
import Dashboard from './Pages/Dashboard';
import Settings from './Pages/Settings';
import LoginPage from './Pages/Login';
import Notfound from './Pages/NotFound';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
  <Routes>
    <Route path='/' element = {<App />}></Route>
      <Route path='/about' element = {<About />}></Route>
      <Route path='/contact' element = {<Contact />}></Route>
      <Route path='/service' element = {<Services />}></Route>
      <Route path='/user/:id' element = {<User />}></Route>
      <Route path="/products" element={<Products />} />
      <Route path ="/login" element={<LoginPage />} />
      <Route path='/dashboard' element={<Dashboard />}>
        <Route path='settings' element={<Settings />}></Route>
      </Route>
      <Route path="*" element = {<Notfound />}></Route>


  </Routes>


  </BrowserRouter>
);



// {/* <BrowserRouter>
//   <Routes>
//     <Route path="/home" element={<App />}>
//       <Route index element={<h2>Home Page</h2>} />
//       <Route path="about" element={<About />} />
//       <Route path="contact" element={<Contact />} />
//       <Route path="service" element={<Services />} />
//       <Route path="user/:id" element={<User />} />
//       <Route path="products" element={<Products />} />
//     </Route>
//   </Routes>
// </BrowserRouter> */}
