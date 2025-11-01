import React from 'react'
import TitleComponent from '../components/TitleComponent'
import HeaderComponent from '../components/HeaderComponent'
import FooterNavComponent from '../components/FooterNavComponent'
import machine1 from './../assets/images/machine/machine1.jpg'
import machine2 from './../assets/images/machine/machine2.jpg'
import machine3 from './../assets/images/machine/machine3.jpg'
import machine4 from './../assets/images/machine/machine4.jpg'
import machine5 from './../assets/images/machine/machine5.jpg'
import machine6 from './../assets/images/machine/machine6.jpg'
import machine7 from './../assets/images/machine/machine7.jpg'
import machine8 from './../assets/images/machine/machine8.jpg'
import machine9 from './../assets/images/machine/machine9.jpg'


const MachineComponent = () => {
    return (
        <div>
            <HeaderComponent></HeaderComponent>
            <TitleComponent title="Machinework blouses"></TitleComponent>
            <div className='container'>
                {/* First Row Photoes  */}
                <div className='row justify-content-evenly mt-5 mb-5'>
                    <div className='col-md-3'>
                        <img
                            src={machine1}
                            className='img-fluid'
                            title='Red Silk Thread Using Gown'
                            style={{ 'height': '400px', 'width': '380px' }}
                        />
                    </div>
                    <div className='col-md-3'>
                        <img
                            src={machine2}
                            className='img-fluid'
                            style={{ 'height': '400px', 'width': '380px' }}
                        />
                    </div>
                    <div className='col-md-3'>
                        <img
                            src={machine3}
                            className='img-fluid'
                            style={{ 'height': '400px', 'width': '380px' }}
                        />
                    </div>
                </div>

                {/* Second  Row Photoes  */}
                <div className='row justify-content-evenly mt-5 mb-5'>
                    <div className='col-md-3'>
                        <img
                            src={machine4}
                            className='img-fluid'
                            title='Red Silk Thread Using Gown'
                            style={{ 'height': '400px', 'width': '380px' }}
                        />
                    </div>
                    <div className='col-md-3'>
                        <img
                            src={machine5}
                            className='img-fluid'
                            style={{ 'height': '400px', 'width': '380px' }}
                        />
                    </div>
                    <div className='col-md-3'>
                        <img
                            src={machine6}
                            className='img-fluid'
                            style={{ 'height': '400px', 'width': '380px' }}
                        />
                    </div>
                </div>
                {/* third Row Photoes  */}
                <div className='row justify-content-evenly mt-5 mb-5'>
                    <div className='col-md-3'>
                        <img
                            src={machine7}
                            className='img-fluid'
                            title='Red Silk Thread Using Gown'
                            style={{ 'height': '400px', 'width': '380px' }}
                        />
                    </div>
                    <div className='col-md-3'>
                        <img
                            src={machine8}
                            className='img-fluid'
                            style={{ 'height': '400px', 'width': '380px' }}
                        />
                    </div>
                    <div className='col-md-3'>
                        <img
                            src={machine9}
                            className='img-fluid'
                            style={{ 'height': '400px', 'width': '380px' }}
                        />
                    </div>
                </div>
            </div>


            <FooterNavComponent></FooterNavComponent>
        </div>
    )
}

export default MachineComponent