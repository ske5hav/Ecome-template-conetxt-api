
import React, { useState } from 'react'
import './contact.css'

const Contact = () => {

  const [userData, setUserData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target

    setUserData({
      ...userData,
      [name]: value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    console.log(userData)

    alert('Your message has been submitted!')

    setUserData({
      name: '',
      email: '',
      subject: '',
      message: ''
    })
  }

  return (
    <div className="contact">

      <h1 className="contact-title">Contact Us</h1>

      <p className="contact-subtitle">
        Have any questions? We would love to hear from you.
      </p>

      <div className="contact-container">

        <div className="contact-info">

          <h2>Get In Touch</h2>

          <p>We are always ready to help you.</p>

          <div className="info-item">
            <h3>📍 Address</h3>
            <p>Gurugram, Haryana, India</p>
          </div>

          <div className="info-item">
            <h3>📧 Email</h3>
            <p>support@shopnow.com</p>
          </div>

          <div className="info-item">
            <h3>📞 Phone</h3>
            <p>+91 9876543210</p>
          </div>

        </div>

        <form className="contact-form" onSubmit={handleSubmit}>

          <h2>Send Us A Message</h2>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={userData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={userData.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={userData.subject}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Write your message..."
            value={userData.message}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </div>
  )
}

export default Contact
