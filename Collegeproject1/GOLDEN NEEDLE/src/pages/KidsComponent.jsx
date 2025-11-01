import React from 'react'
import TitleComponent from '../components/TitleComponent'
import HeaderComponent from '../components/HeaderComponent'
import FooterNavComponent from '../components/FooterNavComponent'
import kid1 from './../assets/images/kids/kid1.jpg'
import kid2 from './../assets/images/kids/kid2.jpg'
import kid3 from './../assets/images/kids/kid3.jpg'
import kid4 from './../assets/images/kids/kid4.jpg'
import kid5 from './../assets/images/kids/kid5.jpg'
import kid6 from './../assets/images/kids/kid6.jpg'
import kid7 from './../assets/images/kids/kid7.jpg'
import kid8 from './../assets/images/kids/kid8.jpg'
import kid9 from './../assets/images/kids/kid9.jpg'

const KidsComponent = () => {
  return (
    <div>
        <div>
            <HeaderComponent></HeaderComponent>
            <TitleComponent title="Kids dresses"></TitleComponent>
            <div className='container'>
                {/* First Row Photoes  */}
                <div className='row justify-content-evenly mt-5 mb-5'>
                    <div className='col-md-3'>
                        <img
                            src={kid1}
                            className='img-fluid'
                            title='Red Silk Thread Using Gown'
                            style={{'height':'380px','width':'360px'}}
                        />
                    </div>
                    <div className='col-md-3'>
                        <img
                            src={kid2}
                            className='img-fluid'
                            style={{'height':'380px','width':'360px'}}
                        />
                    </div>
                    <div className='col-md-3'>
                        <img
                            src={kid3}
                            className='img-fluid'
                            style={{'height':'380px','width':'360px'}}
                        />
                    </div>
                </div>

                 {/* Second  Row Photoes  */}
                 <div className='row justify-content-evenly mt-5 mb-5'>
                    <div className='col-md-3'>
                        <img
                            src={kid4}
                            className='img-fluid'
                            title='Red Silk Thread Using Gown'
                            style={{'height':'380px','width':'360px'}}
                        />
                    </div>
                    <div className='col-md-3'>
                        <img
                            src={kid5}
                            className='img-fluid'
                            style={{'height':'380px','width':'360px'}}
                        />
                    </div>
                    <div className='col-md-3'>
                        <img
                            src={kid6}
                            className='img-fluid'
                            style={{'height':'380px','width':'360px'}}
                        />
                    </div>
                </div>
                 {/* third  Row Photoes  */}
            <div className='row justify-content-evenly mt-5 mb-5'>
                    <div className='col-md-3'>
                        <img
                            src={kid7}
                            className='img-fluid'
                            title='Red Silk Thread Using Gown'
                            style={{'height':'400px','width':'380px'}}
                        />
                    </div>
                    <div className='col-md-3'>
                        <img
                            src={kid8}
                            className='img-fluid'
                            style={{'height':'400px','width':'380px'}}
                        />
                    </div>
                    <div className='col-md-3'>
                        <img
                            src={kid9}
                            className='img-fluid'
                            style={{'height':'400px','width':'380px'}}
                        />
                    </div>
                </div>
            </div>
            </div>
           
            <FooterNavComponent></FooterNavComponent>
    </div>
  )
}

export default KidsComponent