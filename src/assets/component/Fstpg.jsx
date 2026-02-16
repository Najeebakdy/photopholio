import React from 'react';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

function Fstpg() {
  return (
    <div  className="d-flex align-items-center peragraph">
      <Row className="w-100 justify-content-center">
        <Col lg={8} md={10} sm={12} className="text-center">
          
          <h1 className="text-light  ">
            I'm <span className="underline">Jenny Wilson</span> a <br />
            Professional Photographer <br />
            from New York City
          </h1>

          <p className="text-light p-3 ">
            Blanditiis praesentium aliquam illum tempore incidunt debitis<br/>
            dolorem magni est deserunt sed qui libero. Qui voluptas amet.
          </p>

          <Button variant="success"size="lg" href="/Contact">AVAILABLE FOR HIRE</Button>

        </Col>
      </Row>
    </div>
  );
}

export default Fstpg;
