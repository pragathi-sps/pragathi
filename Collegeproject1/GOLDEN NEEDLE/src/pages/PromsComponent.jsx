import React from 'react'
import TitleComponent from '../components/TitleComponent'
import HeaderComponent from '../components/HeaderComponent'
import FooterNavComponent from '../components/FooterNavComponent'
import prom1 from './../assets/images/proms/prom1.jpg'
import prom2 from './../assets/images/proms/prom2.jpg'
import prom3 from './../assets/images/proms/prom3.jpg'
import prom4 from './../assets/images/proms/prom4.jpg'
import prom5 from './../assets/images/proms/prom5.jpg'
import prom6 from './../assets/images/proms/prom6.jpg'
import prom7 from './../assets/images/proms/prom7.jpg'
import prom8 from './../assets/images/proms/prom8.jpg'
import prom9 from './../assets/images/proms/prom9.jpg'



const PromsComponent = () => {
    return (
        <div>
            <HeaderComponent></HeaderComponent>
            <TitleComponent title="Prom Dresses"></TitleComponent>
            <div className='container'>
                {/* First Row Photoes  */}
                <div className='row justify-content-evenly mt-5 mb-5'>
                    <div className='col-md-3'>
                        <img
                            src={prom1}
                            className='img-fluid'
                            title='Red Silk Thread Using Gown'
                            style={{ 'height': '400px', 'width': '380px' }}
                        />
                    </div>
                    <div className='col-md-3'>
                        <img
                            src={prom2}
                            className='img-fluid'
                            style={{ 'height': '400px', 'width': '380px' }}
                        />
                    </div>
                    <div className='col-md-3'>
                        <img
                            src={prom3}
                            className='img-fluid'
                            style={{ 'height': '400px', 'width': '380px' }}
                        />
                    </div>
                </div>

                {/* Second  Row Photoes  */}
                <div className='row justify-content-evenly mt-5 mb-5'>
                    <div className='col-md-3'>
                        <img
                            src={prom4}
                            className='img-fluid'
                            title='Red Silk Thread Using Gown'
                            style={{ 'height': '400px', 'width': '380px' }}
                        />
                    </div>
                    <div className='col-md-3'>
                        <img
                            src={prom5}
                            className='img-fluid'
                            style={{ 'height': '400px', 'width': '380px' }}
                        />
                    </div>
                    <div className='col-md-3'>
                        <img
                            src={prom6}
                            className='img-fluid'
                            style={{ 'height': '400px', 'width': '380px' }}
                        />
                    </div>
                    
                    {/* third Row Photoes  */}
                    <div className='row justify-content-evenly mt-5 mb-5'>
                        <div className='col-md-3'>
                            <img
                                src={prom7}
                                className='img-fluid'
                                title='Red Silk Thread Using Gown'
                                style={{ 'height': '400px', 'width': '380px' }}
                            />
                        </div>
                        <div className='col-md-3'>
                            <img
                                src={prom8}
                                className='img-fluid'
                                style={{ 'height': '400px', 'width': '380px' }}
                            />
                        </div>
                        <div className='col-md-3'>
                            <img
                                src={prom9}
                                className='img-fluid'
                                style={{ 'height': '400px', 'width': '380px' }}
                            />
                        </div>
                    </div>
                </div>
            </div>
            <FooterNavComponent></FooterNavComponent>
        </div>
    )
}

export default PromsComponent