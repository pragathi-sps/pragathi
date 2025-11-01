import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import emailjs from '@emailjs/browser';
import TitleComponent from '../components/TitleComponent'
import HeaderComponent from '../components/HeaderComponent'
import FooterNavComponent from '../components/FooterNavComponent'
const ContactUs = () => {
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [describe, sesetDescribe] = useState('');


  const navigate = useNavigate();

  const sendEmail = (e) => {
    e.preventDefault();

    // emailJs Details
    const serviceId = 'service_478fxa3';
    const templateId = 'template_7cckvrd';
    const publicKey = 'JvZajCJIatHSadwlf';

    const templateParams = {
      from_name: fullName,
      from_email: email,
      to_name: 'GOLDEN NEEDLE ',
      message: describe,
    };

    validateForm();
    emailjs.send(serviceId, templateId, templateParams, publicKey)
      .then((response) => {
        console.log("The Email has sent successfully ..", response);
        setFullName('');
        setPhoneNumber('');
        setEmail('');
        sesetDescribe('');
  
      }).catch((error) => {
        console.error("Error Sending Email :", error);
      });
  }

  const handleFullName = (e) => {
    setFullName(e.target.value);
  }

  const handlePhoneNumber = (e) => {
    setPhoneNumber(e.target.value);
  }

  const handleEmail = (e) => {
    setEmail(e.target.value);
  }

  const handleDescribe = (e) => {
    sesetDescribe(e.target.value);
  }

  const validateForm = () => {
    if (fullName == '' && phoneNumber == '' && email == '' && describe == '') {
      alert('Please Enter the All Contact Details and Perform Submit Button.');
      navigate('/contact')
      exit;
    }
    else {
      navigate('/')
    }
  }
  const handleCancel = () => {
    navigate('/')
  }

  return (
    <div>
      <HeaderComponent></HeaderComponent>
      <TitleComponent title="Contact Us"></TitleComponent>
      <div className='container'>
        <div className='row mb-4 justify-content-evenly' style={{ backgroundColor: '#f1f1f1cs' }}>
          <div className='col-md-5'>
            <h3 className="mt-5">Contact Form</h3>
            <form onSubmit={sendEmail}>
              <div className='form-group'>
                <label className='form-label'>Full Name</label>
                <input
                  type="text"
                  placeholder='Enter Full Name'
                  name='fullName'
                  value={fullName}
                  className='form-control'
                  onChange={handleFullName}
                ></input>
              </div>
              <div className='form-group'>
                <label className='form-label'>Phone Number</label>
                <input
                  type="text"
                  placeholder='Enter Phone'
                  name='phoneNumber'
                  value={phoneNumber}
                  className='form-control'
                  onChange={handlePhoneNumber}
                ></input>
              </div>

              <div className='form-group'>
                <label className='form-label'>Email</label>
                <input
                  type="text"
                  placeholder='Enter EMail'
                  name='email'
                  value={email}
                  className='form-control'
                  onChange={handleEmail}
                ></input>
              </div>

              <div className='form-group mb-3 pb-3'>
                <label className='form-label'>Describe</label>
                <input
                  type="text"
                  placeholder='Enter Description'
                  name='describe'
                  value={describe}
                  className='form-control'
                  onChange={handleDescribe}
                ></input>
              </div>
              <div>
                <button type='submit' className='btn btn-primary me-2' >Submit</button>
                <button className='btn btn-danger' onClick={handleCancel}>Cancel</button>
              </div>
            </form>

          </div>
          <div className='col-md-5'>
            <h5 className='text-dark'>Address</h5>
            <p className='text-dark'>
              GOLDEN NEEDLE<br />
              Tanya complex,9th cross <br />
              Rd,2nd Block,Nagarbhavi <br />
              1st stage, Chandra Layout <br />
            </p>
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.2089540941834!2d77.52299267367131!3d12.958477015168647!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3f5e3ffc35a3%3A0x14c4ecade4ae3164!2sGolden%20Needle%20by%20Nayana!5e0!3m2!1sen!2sin!4v1722415972426!5m2!1sen!2sin" width="500" height="350" style={{ border: 0 }} allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
          </div>
        </div>
      </div>
      <FooterNavComponent></FooterNavComponent>
    </div>
  )
}

export default ContactUs