import React from 'react'
import { Carousel, Card } from 'react-bootstrap'
import { IoStarSharp } from "react-icons/io5";
import './Aboutcarousel.css'   

const testimonials = [
  {
    name: 'Saul Goodman',
    title: 'CEO & Founder',
    img: 'folio.jpg',
    text: 'Pa corporis delenitisemper.roin iacuatur quasi soluta corporis delenitisemper.roin iacuatur quasi soluta corporis delenitisemper.roin iacuatur quasi soluta corporis delenitisemper.roin iacuatur quasi soluta corporis delenitisemper.roin iacuatur quasi soluta corporis delenitisemper. fbfgh roin iacuatur quasi soluta corporis delenitisemper. ffdhfthdfddhbz sddhghdfdh xddgd xgg roin iacuatur quasi soluta corporis delenitisemper.',
    rating: 5,
  },
  {
    name: 'Sara Wilsson',
    title: 'Designer',
    img: 'foliog.jpg',
    text: 'Proin iacuatur quasi soluta corporis del dfhfg hghfg dfh enitisemper.roin iacua isemper.roin iacuatur quasi soluta corporis delenitisemper.roin iacuatur quasi soluta corporis delenitisemper.roin iacuatur quasi soluta corporis delenitisemper.roin iacuatur quasi soluta corporis delenitisemper. fbfgh roin iacuatur quasi soluta corporis delenitisemper. ffdhfthdfddhbz sddhghdfdh xddgd xgg roin iacuatur quasi soluta corporis delenitisemper.',
    rating: 5,
  },
  {
    name: 'Jena Karlis',
    title: 'Store Owner',
    img: 'foliog1.jpg',
    text: 'Ps delenitisemper.roin iacuatur quasi soluta corporis delenitisemper.roin iacuatur quasi soluta corporis delenitisemper.roin iacuatur quasi soluta corporis delenitisemper.roin iacuatur quasi soluta corporis delenitisemper.roin iacuatur quasi soluta corporis delenitisemper. fbfgh roin iacuatur quasi soluta corporis delenitisemper. ffdhfthdfddhbz sddhghdfdh xddgd xgg roin iacuatur quasi soluta corporis delenitisemper.',
    rating: 5,
  },
]

const TestimonialCard = ({ t, dimmed }) => (
  <Card className={`testimonial-card ${dimmed ? 'dimmed' : ''}`}>
    <Card.Body className="text-center">
      <div className="mb-3">
        {[...Array(t.rating)].map((_, i) => (
          <span key={i} className="star"><IoStarSharp /></span>
        ))}
      </div>

      <Card.Text className="testimonial-text">
        {t.text}
      </Card.Text>

      <img
        src={t.img}
        alt={t.name}
        className="testimonial-img"
      />

      <Card.Title>{t.name}</Card.Title>
      <Card.Subtitle className="text-muted">
        {t.title}
      </Card.Subtitle>
    </Card.Body>
  </Card>
)

const Aboutcarousel = () => (
  <div className="testimonial-section">
    <div className="container">
      <div className="mb-4">
        <small className="section-title">TESTIMONIALS</small>
        <h2 className="section-heading">What they are saying</h2>
      </div>

      <Carousel controls={false} indicators interval={4000}>
        {testimonials.map((center, idx) => {
          const prev = (idx + testimonials.length - 1) % testimonials.length
          const next = (idx + 1) % testimonials.length

          return (
            <Carousel.Item key={idx}>
              <div className="carousel-row">
                <TestimonialCard t={testimonials[prev]} dimmed />
                <TestimonialCard t={center} />
                <TestimonialCard t={testimonials[next]} dimmed />
              </div>
            </Carousel.Item>
          )
        })}
      </Carousel>
    </div>
  </div>
)

export default Aboutcarousel
