import React from 'react'
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import { FaLink, FaExpand } from "react-icons/fa";
import { Link } from "react-router-dom"; 
import "./Galleryfst.css";

const images = [
  { src: "p1.jpg",     link: "/GallerySingle", },
  { src: "p2.jpg",     link: "/GallerySingle",  },
  { src: "p3.jpg",     link: "/GallerySingle",  },
  { src: "p4.jpg",     link: "/GallerySingle",  },
  { src: "p5.jpg",     link: "/GallerySingle",  },
  { src: "p6.jpg",     link: "/GallerySingle",  },
  { src: "p7.jpg",     link: "/GallerySingle",  },
  { src: "p8.jpg",     link: "/GallerySingle",  },
];

function Galleryfst() {
  return (
    <div >
       <section className="head-section text-center py-5 text-light">
        <Container>

        <Row className="g-4">
          {images.map((img, idx) => (
            <Col key={idx} xs={12} sm={6} md={3}>
              <Card className="image-card border-0 overflow-hidden">
                <div className="image-container">
                  <Card.Img src={img.src} alt={img.alt} className="image" />
                  <div className="overlay d-flex justify-content-center align-items-center gap-3">
                    
                    <Link to={img.link}>
                      <FaLink className="icon" />
                    </Link>
                  
                    <a href={img.src} target="_blank" rel="noopener noreferrer">
                      <FaExpand className="icon" />
                    </a>
                  </div>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
    </div>
  )
}

export default Galleryfst