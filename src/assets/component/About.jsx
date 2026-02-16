import React from 'react'
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Image from 'react-bootstrap/Image';
import { IoIosArrowForward } from "react-icons/io";
import Carousel from 'react-bootstrap/Carousel';
import { FaStar } from "react-icons/fa";


function About() {
  return (
    <div>
        <div  className="d-flex align-items-center peragraph">
      <Row className="w-100 justify-content-center">
        <Col lg={8} md={10} sm={12} className="text-center">
          
          <h1 className="text-light ">
            About
          </h1>

          <p className="text-light  mt-4 ">
            Blanditiis praesentium aliquam illum tempore incidunt debitis<br/>
            dolorem magni est deserunt sed qui libero. Qui voluptas amet.
          </p>

          <Button variant="success"size="lg" href="/Contact">AVAILABLE FOR HIRE</Button>

        </Col>
      </Row>
      </div>
      <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="/" className='text-succes'>Home</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link href="#home">/</Nav.Link>
            <Nav.Link href="#home">About</Nav.Link>
            
          </Nav>
        </Container>
      </Navbar>
    <div  className='about text-light p-5 ' >
              
        <Row className="align-items-center">
          
          
          <Col md={5}>
            <Image 
              src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e"
              fluid
              rounded
            />
          </Col>

          
          <Col md={7}  >
            <h2 className="mb-4 mt-4">
              UI/UX Designer & Professional Photographer
              <br /> from New York & Web Developer.
            </h2>

            <p className="mb-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>

            <Row >
              <Col sm={6}>
                <p><IoIosArrowForward className='text-success' /><strong>Birthday:</strong> 1 May 1995</p>
                <p><IoIosArrowForward className='text-success' /><strong>Website:</strong> www.example.com</p>
                <p><IoIosArrowForward className='text-success' /><strong>Phone:</strong> +123 456 7890</p>
                <p><IoIosArrowForward className='text-success' /><strong>City:</strong> New York, USA</p>
              </Col>

              <Col sm={6}>
                <p><IoIosArrowForward className='text-success' /><strong>Age:</strong> 30</p>
                <p><IoIosArrowForward  className='text-success'/><strong>Degree:</strong> Master</p>
                <p><IoIosArrowForward  className='text-success'/><strong>Email:</strong> email@example.com</p>
                <p><IoIosArrowForward className='text-success' /><strong>Freelance:</strong> Available</p>
              </Col>
            </Row>

            <p className="mt-3 ">
              Officiis eligendi itaque labore et dolorum mollitia officiis optio vero. 
              Quisquam sunt adipisci omnis et ut. Nulla accusantium dolor incidunt officia tempore.
               Et eius omnis. Cupiditate ut dicta maxime officiis quidem quia. Sed et consectetur 
              qui quia repellendus itaque neque. Aliquid amet quidem ut quaerat cupiditate.
               Ab et eum qui repellendus omnis culpa magni laudantium dolores.
            </p>
            <p className='mt-3'>Recusandae est praesentium consequatur eos voluptatem. Vitae dolores aliquam itaque odio 
                nihil. Neque ut neque ut quae voluptas. Maxime corporis aut ut ipsum consequatur. Repudiandae 
                sunt sequi minus qui et. Doloribus molestiae officiis. Soluta eligendi fugiat omnis enim.
                 Numquam alias sint possimus eveniet ad. Ratione in earum eum magni totam.</p>
          </Col>

        </Row>
        </div>
       
        
      
      
    
        
    </div>
  )
}

export default About