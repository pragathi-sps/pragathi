import React from 'react'
import TitleComponent from '../components/TitleComponent'
import HeaderComponent from '../components/HeaderComponent'
import FooterNavComponent from '../components/FooterNavComponent'
import hand1 from './../assets/images/Hand/hand1.jpg'
import hand2 from './../assets/images/Hand/hand2.jpg'
import hand3 from './../assets/images/Hand/hand3.jpg'
import hand4 from './../assets/images/Hand/hand4.jpg'
import hand5 from './../assets/images/Hand/hand5.jpg'
import hand6 from './../assets/images/Hand/hand6.jpg'
import hand7 from './../assets/images/Hand/hand7.jpg'
import hand8 from './../assets/images/Hand/hand8.jpg'
import hand9 from './../assets/images/Hand/hand9.jpg'

const HandComponent = () => {
  return (
    <div>
         <HeaderComponent></HeaderComponent>
            <TitleComponent title="Handwork Blouses"></TitleComponent>
            <div className='container'>
                {/* First Row Photoes  */}
                <div className='row justify-content-evenly mt-5 mb-5'>
                    <div className='col-md-3'>
                        <img
                            src={hand1}
                            className='img-fluid'
                            title='Red Silk Thread Using Gown'
                            style={{'height':'400px','width':'380px'}}
                        />
                    </div>
                    <div className='col-md-3'>
                        <img
                            src={hand2}
                            className='img-fluid'
                            style={{'height':'400px','width':'380px'}}
                        />
                    </div>
                    <div className='col-md-3'>
                        <img
                            src={hand3}
                            className='img-fluid'
                            style={{'height':'400px','width':'380px'}}
                        />
                    </div>
                </div>

                 {/* Second  Row Photoes  */}
                 <div className='row justify-content-evenly mt-5 mb-5'>
                    <div className='col-md-3'>
                        <img
                            src={hand4}
                            className='img-fluid'
                            title='Red Silk Thread Using Gown'
                            style={{'height':'400px','width':'380px'}}
                        />
                    </div>
                    <div className='col-md-3'>
                        <img
                            src={hand5}
                            className='img-fluid'
                            style={{'height':'400px','width':'380px'}}
                        />
                    </div>
                    <div className='col-md-3'>
                        <img
                            src={hand6}
                            className='img-fluid'
                            style={{'height':'400px','width':'380px'}}
                        />
                    </div>
                </div>
                {/* third Row Photoes  */}
            <div className='row justify-content-evenly mt-5 mb-5'>
                    <div className='col-md-3'>
                        <img
                            src={hand7}
                            className='img-fluid'
                            title='Red Silk Thread Using Gown'
                            style={{'height':'400px','width':'380px'}}
                        />
                    </div>
                    <div className='col-md-3'>
                        <img
                            src={hand8}
                            className='img-fluid'
                            style={{'height':'400px','width':'380px'}}
                        />
                    </div>
                    <div className='col-md-3'>
                        <img
                            src={hand9}
                            className='img-fluid'
                            style={{'height':'400px','width':'380px'}}
                        />
                    </div>
                </div>
            </div>
            <FooterNavComponent></FooterNavComponent>
    </div>
  )
}

export default HandComponent