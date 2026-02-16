import React from 'react'
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Card from 'react-bootstrap/Card';
import { MdAutoGraph } from "react-icons/md";
import { FiSquare } from "react-icons/fi";
import { SlCalender } from "react-icons/sl";
import { IoMdWifi } from "react-icons/io";
import Carousel from 'react-bootstrap/Carousel';
import { FaStar } from "react-icons/fa";
import Image from 'react-bootstrap/Image';



function Service() {
  return (
    <div>
      <div  className="d-flex align-items-center peragraph">
      <Row className="w-100 justify-content-center">
        <Col lg={8} md={10} sm={12} className="text-center">
          
          <h1 className="text-light  ">
            Service
            
          </h1>

          <p className="text-light p-3 ">
           Odio et unde deleniti. Deserunt numquam exercitationem. Officiis quo odio sint 
           voluptas consequatur ut a odio voluptatem. Sit dolorum debitis veritatis natus
            dolores. Quasi ratione sint. Sit quaerat ipsum dolorem.
          </p>

          <Button variant="success"size="lg" href="/Contact">AVAILABLE FOR HIRE</Button>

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
      
       
      <Container fluid className=" py-5 cards  ">
      <Container>
        <Row className="text-center">
          
          <Col md={3}>
            <Card className="bg-secondary text-white p-3 mb-4">
              <div className="m-3">
                <span className="bg-success rounded-circle p-3">
                  <MdAutoGraph />
                </span>
              </div>
              <h5 className='pt-4'>Lorem Ipsum</h5>
              <p>
                Voluptatum deleniti atque corrupti quos dolores et quas
                
              </p>
            </Card>
          </Col>

          <Col md={3}>
            <Card className="bg-secondary text-white p-3 mb-4">
              <div className="m-3">
                <span className="bg-success rounded-circle p-3">
                  <FiSquare />
                </span>
              </div>
              <h5 className='pt-4'>Sed ut perspici</h5>
              <p>
                Duis aute irure dolor in reprehenderit in voluptate velit
              </p>
            </Card>
          </Col>

          <Col md={3}>
            <Card className="bg-secondary text-white p-3 mb-4">
              <div className="m-3">
                <span className="bg-success rounded-circle p-3">
                  <SlCalender />
                </span>
              </div>
              <h5 className='pt-4'>Magni Dolores</h5>
              <p>
                Excepteur sint occaecat cupidatat non  proident
              </p>
            </Card>
          </Col>

          <Col md={3}>
            <Card className="bg-secondary text-white p-3 mb-4">
              <div className="m-3">
                <span className="bg-success rounded-circle p-3">
                  <IoMdWifi />
                </span>
              </div>
              <h5 className='pt-4'>Nemo Enim</h5>
              <p>
                At vero eos et accusamus et iusto odio  dignissimos
              </p>
            </Card>
          </Col>

        </Row>
      </Container>
    </Container>
    <div className='p-3  px-5 text-light pricing'>
            <h6 >PRICING <span className='text-success fs-small'>________________</span></h6>
            <h2 >Check my adorable pricing</h2>
    </div>
      <Container fluid className=" text-white py-5 photography">
      <Container>
        <Row>
          
          
          <Col md={6}>
            <div className="d-flex justify-content-between border-bottom py-3 ">
              <h5>Portrait Photography</h5>
              <span className="text-success">$160.00</span>
            </div>

            <div className="d-flex justify-content-between border-bottom py-3">
              <h5>Sports Photography</h5>
              <span className="text-success">$200.00</span>
            </div>

            <div className="d-flex justify-content-between border-bottom py-3">
              <h5>Wedding Photography</h5>
              <span className="text-success">$500.00</span>
            </div>
          </Col>

          
          <Col md={6}>
            <div className="d-flex justify-content-between border-bottom py-3">
              <h5>Fashion Photography</h5>
              <span className="text-success">$300.00</span>
            </div>

            <div className="d-flex justify-content-between border-bottom py-3">
              <h5>Still Life Photography</h5>
              <span className="text-success">$120.00</span>
            </div>

            <div className="d-flex justify-content-between border-bottom py-3">
              <h5>Photojournalism</h5>
              <span className="text-success">$200.00</span>
            </div>
          </Col>

        </Row>
      </Container>
    </Container>
    
    


        
       

      
    </div>
  )
}

export default Service