import React from 'react'
import TitleComponent from '../components/TitleComponent'
import ContentComponent from '../components/ContentComponent'
import HeaderComponent from '../components/HeaderComponent'
import FooterNavComponent from '../components/FooterNavComponent'
import { Link } from 'react-router-dom'
import img1 from './../assets/images/img1.jpg'
import pg from  './../assets/images/pg.jpg'
import bg2 from './../assets/images/bg2.jpg'
import mw from './../assets/images/mw.jpg'
import hw1 from './../assets/images/hw1.jpg'
import cm from './../assets/images/cm.jpg'
const Designs = () => {
  return (
    <div>
      <HeaderComponent></HeaderComponent>
      <TitleComponent title="Designs"></TitleComponent>
      <div className='container'>
        <div className='row justify-content-evenly'>
          <div className='col-md-3'>
            <div className="card" style={{ width: '18rem' }}>
              <img src={img1} className="card-img-top img-fluid" alt="..." />
              <div className="card-body">
                <h5 className="card-title">BRIDAL GOWNS</h5>
                <p className="card-text"></p>
                <Link to={'/designs/gowns'} href="#" className="btn btn-primary">Show More</Link>
              </div>
            </div>
          </div>
          <div className='col-md-3'>
            <div className="card" style={{ width: '18rem' }}>
              <img src={pg} className="card-img-top img-fluid" alt="..." />
              <div className="card-body">
                <h5 className="card-title">PROM DRESS</h5>
                <p className="card-text"></p>
                <Link to={'/designs/proms'} href="#" className="btn btn-primary">Show More</Link>
              </div>
            </div>
          </div>
          <div className='col-md-3'>
            <div className="card" style={{ width: '18rem'}}>
              <img src={bg2} className="card-img-top img-fluid" alt="..." />
              <div className="card-body">
                <h5 className="card-title">BRIDE AND GROOM</h5>
                <p className="card-text"></p>
                <Link to={'/Designs/bridegrom'} href="#" className="btn btn-primary">Show More</Link>
              </div>
            </div>
          </div>
        </div>
        {/* Second Row */}
        <div className='row justify-content-evenly mt-5 mb-5'>
          <div className='col-md-3'>
            <div className="card" style={{ width: '18rem' }}>
              <img src={mw} className="card-img-top img-fluid" alt="..." />
              <div className="card-body">
                <h5 className="card-title">MACHINE WORK BLOUSE</h5>
                <p className="card-text"></p>
                <Link to={'/Designs/machine'} href="#" className="btn btn-primary">Show More</Link>
              </div>
            </div>
          </div>
          <div className='col-md-3'>
            <div className="card" style={{ width: '18rem' }}>
              <img src={hw1} className="card-img-top img-fluid" alt="..." />
              <div className="card-body">
                <h5 className="card-title">HAND WORK BLOUSE</h5>
                <p className="card-text"></p>
                <Link to={'/Designs/hand'} href="#" className="btn btn-primary">Show More</Link>
              </div>
            </div>
          </div>
          <div className='col-md-3'>
            <div className="card" style={{ width: '18rem' }}>
              <img src={cm} className="card-img-top img-fluid" alt="..." />
              <div className="card-body">
                <h5 className="card-title">KIDS DESIGNS</h5>
                <p className="card-text"></p>
                <Link to={'/Designs/kids'} href="#" className="btn btn-primary">Show More</Link>
              </div>
            </div>
          </div>
        </div>
        </div>
      <FooterNavComponent></FooterNavComponent>
    </div>
  )
}

export default Designs