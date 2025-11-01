import React from 'react'
import TitleComponent from '../components/TitleComponent'
import HeaderComponent from '../components/HeaderComponent'
import FooterNavComponent from '../components/FooterNavComponent'
import bride1 from './../assets/images/bridegrom/bride1.jpg'
import bride2 from './../assets/images/bridegrom/bride2.jpg'
import bride3 from './../assets/images/bridegrom/bride3.jpg'
import bride4 from './../assets/images/bridegrom/bride4.jpg'
import bride5 from './../assets/images/bridegrom/bride5.jpg'
import bride6 from './../assets/images/bridegrom/bride6.jpg'

const BridegromComponent = () => {
  return (
    <div>
         <HeaderComponent></HeaderComponent>
            <TitleComponent title="Bride and Grom"></TitleComponent>
            <div className='container'>
                {/* First Row Photoes  */}
                <div className='row justify-content-evenly mt-5 mb-5'>
                    <div className='col-md-3'>
                        <img
                            src={bride1}
                            className='img-fluid'
                            title='Red Silk Thread Using Gown'
                            style={{'height':'420px','width':'300px'}}
                        />
                    </div>
                    <div className='col-md-3'>
                        <img
                            src={bride2}
                            className='img-fluid'
                            style={{'height':'420px','width':'300px'}}
                        />
                    </div>
                    <div className='col-md-3'>
                        <img
                            src={bride3}
                            className='img-fluid'
                            style={{'height':'420px','width':'300px'}}
                        />
                    </div>
                </div>

                 {/* Second  Row Photoes  */}
                 <div className='row justify-content-evenly mt-5 mb-5'>
                    <div className='col-md-3'>
                        <img
                            src={bride4}
                            className='img-fluid'
                            title='Red Silk Thread Using Gown'
                            style={{'height':'420px','width':'300px'}}
                        />
                    </div>
                    <div className='col-md-3'>
                        <img
                            src={bride5}
                            className='img-fluid'
                            style={{'height':'420px','width':'300px'}}
                        />
                    </div>
                    <div className='col-md-3'>
                        <img
                            src={bride6}
                            className='img-fluid'
                            style={{'height':'420px','width':'300px'}}
                        />
                    </div>
                </div>
            </div>
            <FooterNavComponent></FooterNavComponent>
    </div>
  )
}

export default BridegromComponent