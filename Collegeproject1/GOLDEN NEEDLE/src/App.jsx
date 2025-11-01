import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import 'bootstrap-icons/font/bootstrap-icons.css';
import Home from './pages/Home'
import Designs from './pages/Designs'
import HeaderComponent from './components/HeaderComponent'
import ContactUs from './pages/ContactUs'
import AboutUs from './pages/AboutUs'
import FooterComponent from './components/FooterComponent'
import GownsComponent from './pages/GownsComponent';
import PromsComponent from './pages/PromsComponent';
import HandComponent from './pages/HandComponent';
import MachineComponent from './pages/MachineComponent';
import BridegromComponent from './pages/BridegromComponent';
import KidsComponent from './pages/KidsComponent';


function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />}></Route>
          <Route path='/home' element={<Home />}></Route>
          <Route path='/designs' element={<Designs />}></Route>
          <Route path='/contact' element={<ContactUs />}></Route>
          <Route path='/about' element={<AboutUs />}></Route>
          <Route path='/designs/gowns' element={<GownsComponent />}></Route>
          <Route path='/designs/proms' element={<PromsComponent />}></Route>
          <Route path='/designs/hand' element={<HandComponent />}></Route>
          <Route path='/designs/machine' element={<MachineComponent />}></Route>
          <Route path='/designs/bridegrom' element={<BridegromComponent />}></Route>
          <Route path='/designs/kids' element={<KidsComponent />}></Route>
        </Routes>
        <FooterComponent></FooterComponent>
      </BrowserRouter>
    </>
  )
}

export default App
