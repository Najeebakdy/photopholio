import React from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { Link } from "react-router-dom";

function Project() {
  return (
    <Navbar bg="black" variant="dark" expand="lg" className="py-3 navbar" >
      <Container>
        <Navbar.Brand href="#" className="fs-3">
          <i className="bi bi-camera text-success me-2"></i>
          PhotoFolio
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar">
          <Nav className="mx-auto">
            <Nav.Link href="/">HOME</Nav.Link>
            <Nav.Link href="/About" >ABOUT</Nav.Link>

            <NavDropdown title="GALLERY" >
              <NavDropdown.Item href="/Gallerysingle">Nature</NavDropdown.Item>
              <NavDropdown.Item href="/Gallerysingle">People</NavDropdown.Item>
              <NavDropdown.Item href="/Gallerysingle">Architecture</NavDropdown.Item>
              <NavDropdown.Item href="/Gallerysingle">Animals</NavDropdown.Item>
              <NavDropdown.Item href="/Gallerysingle">Sports</NavDropdown.Item>
              <NavDropdown.Item href="/Gallerysingle">Travel</NavDropdown.Item>
            </NavDropdown>

            <Nav.Link href="/Service">SERVICES</Nav.Link>
            <Nav.Link href="/Contact">CONTACT</Nav.Link>
          </Nav>

          
          <div >
            <i className="bi bi-twitter-x text-secondary me-3"></i>
            <i className="bi bi-facebook text-secondary  me-3"></i>
            <i className="bi bi-instagram text-secondary me-3"></i>
            <i className="bi bi-linkedin text-secondary"></i>
          </div>
        </Navbar.Collapse>

      </Container>
    </Navbar>
  );
}

export default Project;
