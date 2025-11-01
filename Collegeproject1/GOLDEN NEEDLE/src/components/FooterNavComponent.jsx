import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/images/logo.jpg'
import logo1 from './../assets/images/logo1.jpg'
const FooterNavComponent = () => {
    return (
        <div>
            <div className='container-fluid'>
                <div className='row bg-dark justify-content-evenly'>
                    <div className='col-md-3'>
                        <h5 className='text-white'>GOLDEN NEEDLE</h5>
                        <p className='text-white'>SEWING AND APPLIQUE STUDIO</p>
                    </div>

                    <div className='col-md-3'>
                        <h5 className='text-white'>Address</h5>
                        <p className='text-white'>
                            GOLDEN NEEDLE<br />
                            Tanya complex,9th cross <br />
                            Rd,2nd Block,Nagarbhavi <br />
                            1st stage, Chandra Layout <br />
                        </p>
                    </div>
                    <div className='col-md-3' >
                        <img src={logo1} className='img-fluid'
                            style={{ 'height': '80px', 'width': '80px', 'paddingTop': '10px', 'marginLeft': '100px' }}
                        />
                        <p><i className="bi bi-envelope-at text-white"></i> <a className='text-white' href='mailto:sinchanagowda444@gmail.com' style={{ 'textDecoration': 'none' }}>sinchanagowda444@gmail.com</a></p>
                        <a href='https://www.instagram.com/team.rochi?igsh=OTc4bXUyOWR2MGQ=' ><i class="bi bi-instagram text-white" ></i></a>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default FooterNavComponent