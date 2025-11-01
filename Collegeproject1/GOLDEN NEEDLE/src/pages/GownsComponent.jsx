import React from 'react'
import TitleComponent from '../components/TitleComponent'
import HeaderComponent from '../components/HeaderComponent'
import FooterNavComponent from '../components/FooterNavComponent'
import gown1 from './../assets/images/gowns/gown1.jpg'
import gown2 from './../assets/images/gowns/gown2.jpg'
import gown3 from './../assets/images/gowns/gown3.jpg'
import gown4 from './../assets/images/gowns/gown4.jpg'
import gown5 from './../assets/images/gowns/gown5.jpg'
import gown6 from './../assets/images/gowns/gown6.jpg'
const GownsComponent = () => {
    return (
        <div>
            <HeaderComponent></HeaderComponent>
            <TitleComponent title="Bridal Gowns"></TitleComponent>
            <div className='container'>
                {/* First Row Photoes  */}
                <div className='row justify-content-evenly mt-5 mb-5'>
                    <div className='col-md-3'>
                        <img
                            src={gown1}
                            className='img-fluid'
                            title='Red Silk Thread Using Gown'
                            style={{'height':'400px','width':'360px'}}
                        />
                    </div>
                    <div className='col-md-3'>
                        <img
                            src={gown2}
                            className='img-fluid'
                            style={{'height':'400px','width':'360px'}}
                        />
                    </div>
                    <div className='col-md-3'>
                        <img
                            src={gown3}
                            className='img-fluid'
                            style={{'height':'400px','width':'360px'}}
                        />
                    </div>
                </div>

                 {/* Second  Row Photoes  */}
                 <div className='row justify-content-evenly mt-5 mb-5'>
                    <div className='col-md-3'>
                        <img
                            src={gown4}
                            className='img-fluid'
                            title='Red Silk Thread Using Gown'
                            style={{'height':'400px','width':'360px'}}
                        />
                    </div>
                    <div className='col-md-3'>
                        <img
                            src={gown5}
                            className='img-fluid'
                            style={{'height':'400px','width':'360px'}}
                        />
                    </div>
                    <div className='col-md-3'>
                        <img
                            src={gown6}
                            className='img-fluid'
                            style={{'height':'400px','width':'360px'}}
                        />
                    </div>
                </div>
            </div>
            <FooterNavComponent></FooterNavComponent>
        </div>
    )
}

export default GownsComponent