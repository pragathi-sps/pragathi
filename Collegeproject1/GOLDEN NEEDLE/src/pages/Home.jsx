import React from 'react'
import TitleComponent from '../components/TitleComponent'
import ContentComponent from '../components/ContentComponent'
import HeaderComponent from '../components/HeaderComponent'
import CarouselComponent from '../components/CarouselComponent'
import Image2 from './../assets/images/growth1.jpg'
import { Link } from 'react-router-dom'
import logo1 from './../assets/images/logo1.jpg'
import home1 from './../assets/images/home.jpg'
const Home = () => {
  return (
    <div>
      <HeaderComponent></HeaderComponent>
      <CarouselComponent></CarouselComponent>
      <div className='container-fluid'>
        <div className='row justify-content-evenly mt-4'>
          <div className='col-md-10'>
            <h2 className='display-6 text-center' >Discover the Art of Individual Style at GOLDEN NEEDLE Where every piece tells a story and every visit is a unique experience.</h2>
          </div>
        </div>



        <div className='row justify-content-evenly mt-5 mb-5'>
          
          <div className='col-md-2' >
            <div className='text-center' style={{ 'height': '100px', 'width': '200px', 'backgroundColor': 'lavender' }}>
                <h1><i className="bi bi-percent text-dark"></i></h1>
                <h6>COST EFFETIVE</h6>
            </div>
          </div>
          <div className='col-md-2'>
            <div className='text-center' style={{ 'height': '100px', 'width': '200px', 'backgroundColor': 'lavender' }}>
            <h1><i className="bi bi-eye text-dark"></i></h1>
            <h6>VISION</h6>
            </div>
          </div>
          <div className='col-md-2'>
            <div className='text-center' style={{ 'height': '100px', 'width': '200px', 'backgroundColor': 'lavender' }}>
            <h1><i className="bi bi-alarm text-dark"></i></h1>
            <h6>ON TIME</h6>
            </div>
          </div>
          <div className='col-md-2'>
            <div className='text-center' style={{ 'height': '100px', 'width': '200px', 'backgroundColor': 'lavender' }}>
            <h1><i className="bi bi-emoji-laughing text-dark"></i></h1>
            <h6>1K+ HAPPY COSTMER</h6>
               
            </div>            
          </div>
        </div>

        <div className='row justify-content-evenly mt-5 mb-5'>
          <div className='col-md-2' >
            <div className='text-center' style={{ 'height': '100px', 'width': '200px', 'backgroundColor': 'lavender' }}>
            <h1><i className="bi bi-handbag text-dark"></i></h1>
            <h6>CUSTOMIZE DESIGNS</h6>
            </div>
          </div>
          <div className='col-md-2'>
            <div className='text-center' style={{ 'height': '100px', 'width': '200px', 'backgroundColor': 'lavender' }}>
            <h1><i className="bi bi-people text-dark"></i></h1>
            <h6>OUR TEAM</h6>
            </div>
          </div>
          <div className='col-md-2'>
            <div className='text-center' style={{ 'height': '100px', 'width': '200px', 'backgroundColor': 'lavender' }}>
            <h1><i className="bi bi-envelope-at text-dark"></i></h1>
            <h6>goldenneedle.nayana@</h6>
            </div>
          </div>
          <div className='col-md-2'>
            <div className='text-center' style={{ 'height': '100px', 'width': '200px', 'backgroundColor': 'lavender' }}>
            <h1><i className="bi bi-balloon text-dark"></i></h1>
            <h6>CUSTOMIZED KIDS DRESS</h6>
            </div>            
          </div>
        </div>
        {/*DEsign in home Page */}
        <div className="row justify-content-evenly mb-5">
          
          <div className="col-md-5">
          <h3 className='text-center'>Boutique</h3>
          <p>
          Welcome to the Golden Needle by Nayana! We are your go-to destination for all things sewing, quilting, and crafting. Our boutique offers a carefully curated selection of high-quality fabrics, sewing supplies, and unique patterns 
          to inspire your next project. Whether you’re a seasoned crafter or just starting out, you’ll find everything you need to unleash your creativity.
          At Golden Needle by Nayana, we believe in transforming the ordinary into the extraordinary. Our boutique is a haven for those who appreciate the delicate artistry of fine fashion and the craftsmanship that makes each piece unique.
            Golden Needle by Nayana is more than just a boutique; it's a celebration of elegance, creativity, and individuality. Founded by Nayana, a visionary in the world of fashion, our boutique blends traditional techniques with contemporary
             design to create clothing that speaks to the heart and soul.
            </p>
          </div>
          <div className="col-md-5">
            <img src={home1}  
               className='img-fluid'
               style={{'height':'500px'}}
            />
          </div>
        </div>
        {/* short cut navigations */}
        <div className='row bg-dark justify-content-evenly'>
          <div className='col-md-3'>
            <h5 className='text-white'>GOLDEN NEEDLE</h5>
            <p className='text-white'>
              SEWING AND APPLIQUE STUDIO</p>
          </div>

          <div className='col-md-3' >
            <h5 className='text-white'>Address</h5>
            <p className='text-white'>
              GOLDEN NEEDLE<br />
              Tanya complex,9th cross <br />
              Rd,2nd Block,Nagarbhavi <br />
              1st stage, Chandra Layout
            </p>
          </div>
          <div className='col-md-3' >
             <img src={logo1} className='img-fluid'
               style={{'height':'80px','width':'80px','paddingTop':'10px','marginLeft':'100px'}}
             /> 
             <p><i className="bi bi-envelope-at text-white"></i> <a className='text-white' href='mailto:sinchanagowda444@gmail.com' style={{'textDecoration':'none'}}>sinchanagowda444@gmail.com</a></p>    
             <a href='https://www.instagram.com/golden_needle_by_nayana?igsh=MTNlcmt0Zjg4YnA0Ng==' ><i class="bi bi-instagram text-white" ></i> instagram</a>
             
          </div>
        </div>

        /* !-- End of Container - */
      </div>

    </div>
  )
}

export default Home