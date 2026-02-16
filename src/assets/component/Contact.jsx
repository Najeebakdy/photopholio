import React from 'react'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Container from 'react-bootstrap/Container'; 
import Form from "react-bootstrap/Form";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";


function Contact() {
  return (
    <div>
      <div  className="d-flex align-items-center peragraph">
      <Row className="w-100 justify-content-center">
        <Col lg={8} md={10} sm={12} className="text-center">
          
          <h1 className="text-light ">
            Contact
          </h1>

          <p className="text-light  mt-4 ">
            Blanditiis praesentium aliquam illum tempore incidunt debitis<br/>
            dolorem magni est deserunt sed qui libero. Qui voluptas amet.
          </p>

         

        </Col>
      </Row>
      </div>
       <div>
        <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="/" className='text-succes'>Home</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link href="#home">/</Nav.Link>
            <Nav.Link href="#home">About</Nav.Link>
            
          </Nav>
        </Container>
      </Navbar>
      </div>
      <div >
      <Container fluid className=" text-light py-5 form">
      <Container  >

      
        <Row className="text-center mb-5">
          <Col md={4}>
            <FaMapMarkerAlt className="text-success fs-3 mb-2" />
            <h5>Location</h5>
            <p>A108 Adam Street, New York, NY 535022</p>
          </Col>

          <Col md={4}>
            <FaPhoneAlt className="text-success fs-3 mb-2" />
            <h5>Call</h5>
            <p>+1 5589 55488 55</p>
          </Col>

          <Col md={4}>
            <FaEnvelope className="text-success fs-3 mb-2" />
            <h5>Email</h5>
            <p>info@example.com</p>
          </Col>
        </Row>

        
        <Form>
          <Row>
            <Col md={6} className="mb-3">
              <Form.Control
                type="text"
                placeholder="Your Name"
                className="bg-dark text-light border-secondary"
              />
            </Col>

            <Col md={6} className="mb-3">
              <Form.Control
                type="email"
                placeholder="Your Email ..."
                className="bg-dark text-light border-secondary"
              />
            </Col>
          </Row>

          <Form.Group className="mb-3">
            <Form.Control
              type="text"
              placeholder="Subject"
              className="bg-dark text-light border-secondary"
            />
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Control
              as="textarea"
              rows={5}
              placeholder="Message"
              className="bg-dark text-light border-secondary"
            />
          </Form.Group>

          <div className="text-center">
            <Button variant="success" size="lg">
              Send Message
            </Button>
          </div>
        </Form>

      </Container>
    </Container>
      </div>
    </div>
  )
}

export default Contact