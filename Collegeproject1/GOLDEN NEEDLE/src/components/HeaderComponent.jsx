import React from 'react'
import { Link } from 'react-router-dom'
import logo1 from './..//assets/images/logo1.jpg'

const HeaderComponent = () => {
  return (
    <div>
        <nav className="navbar navbar-expand-lg navbar-primary header">
        <div className="container-fluid">
            <Link to={'/'} className="navbar-brand text-light" href="#">
            <img src={logo1} widht='50px' height='50px' className='rounded-circle' /> GOLDEN NEEDLE
            </Link>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav" style={{'marginLeft':'500px'}}>
                <li className="nav-item">
                <Link to={'/home'} className="nav-link nav-link-ltr active text-white" aria-current="page" href="#">Home</Link>
                </li>
                <li className="nav-item">
                <Link to={'/designs'} className="nav-link nav-link-ltr text-white" href="#">Designs</Link>
                </li>
                <li className="nav-item">
                <Link to={'/contact'} className="nav-link nav-link-ltr text-white" href="#">Contact Us</Link>
                </li>
                <li className="nav-item">
                <Link to={'/about'} className="nav-link nav-link-ltr text-white" href="#"> About Us</Link>
                </li>
            </ul>
            </div>
        </div>
        </nav>
    </div>
  )
}

export default HeaderComponent