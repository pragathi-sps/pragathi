import React from 'react'
import Accordion from 'react-bootstrap/Accordion';
import TitleComponent from '../components/TitleComponent'
import ContentComponent from '../components/ContentComponent'
import HeaderComponent from '../components/HeaderComponent'
import FooterNavComponent from '../components/FooterNavComponent'
import image1 from './../assets/images/bgd1.jpg'
import image2 from './../assets/images/bgd.jpg'
const AboutUs = () => {

  let imageStyle = {
    backgroundImage: `url(${image1})`,
    width: '100vw',
    height: '80vh',
    backgroundPosition: 'center',
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
  };

  return (
    <div>
      <HeaderComponent></HeaderComponent>
      <TitleComponent title="About Us"></TitleComponent>
      <div className='container' >
        <div className="row">
          <div className="col-md-12">
            <img src={image2}
              className='img-fluid'
            />
          </div>
        </div>
        <div className='row justify-content-evenly mt-5 mb-5'>

          <div className='col-md-12'>
            <p>
              <b>Welcome to Golden Needle Sewing and Applique Studio!</b>
              </p>
            <p className='newfont'>

              At Golden Needle Sewing and Applique Studio, we are dedicated to transforming fabric into art.
              Located in Nagarbhavi chandra layout, our studio is a haven for creativity and craftsmanship,
              where sewing enthusiasts and beginners alike can explore the art of sewing and applique.
            </p>
            <p className='newfont'>
              Golden Needle Sewing and Applique Studio was founded with a simple but profound goal: to share
              the joy and satisfaction of creating beautiful, handcrafted pieces. Our founder, Nayana Praveen,
              started this journey with a deep passion for sewing and a desire to create a space where individuals
              could come together to learn, create, and inspire one another.
            </p>
            <p className='newfont'>At Golden needle, we specialize in designer sarees, custom-made blouses and other costumes, and any
              sort of ceremonial ensemble for women and kids. At a glance, it is a boutique store with a great collection
              of designer attire. The difference is that most of the clothes we make are inspired by our nation’srich
              heritage of art and craft. We blend these heritage-inspired designs with the finest fabrics and shape them
              according to the customer’s needs. Thanks to our exceptional team of designers, embroidery / cutwork specialists
              and other supporting staff, the Golden needle have already succeeded in setting a noble trend in the ceremonial.</p>
              <p className='newfont'>
              Step into our boutique and experience a space where fashion meets artistry. Our knowledgeable team is here to provide
               personalized service, helping you find the perfect piece that complements your unique style. Whether you're seeking a 
               statement piece or a classic wardrobe staple, Golden Needle by Nayana offers an unparalleled shopping experience.
              </p>
              <p className='newfont'>
              For inquiries, appointments, or more information, please reach out to us at <b>70228-35356</b>.
               Follow us on instagram <b>golden_needle_by_nayana</b> to stay updated on our latest collections.
              </p>
          </div>
        </div>
      </div>
      <FooterNavComponent></FooterNavComponent>
    </div>
  )
}

export default AboutUs