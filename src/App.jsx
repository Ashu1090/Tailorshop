import React, { useState, useEffect } from 'react'
import { Navbar, Nav, Container, Button, Card, Row, Col } from 'react-bootstrap'

function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50
      setScrolled(isScrolled)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const services = [
    {
      icon: '🎀',
      title: 'Custom Stitching',
      description: 'Perfect fit garments tailored to your measurements'
    },
    {
      icon: '👗',
      title: 'Dress Alterations',
      description: 'Expert alterations for your existing wardrobe'
    },
    {
      icon: '✨',
      title: 'Bridal Wear',
      description: 'Elegant bridal outfits designed to perfection'
    },
    {
      icon: '💃',
      title: 'Evening Wear',
      description: 'Stylish evening dresses and formal wear'
    },
    {
      icon: '👚',
      title: 'Casual Wear',
      description: 'Comfortable everyday clothing made to order'
    },
    {
      icon: '🧵',
      title: 'Repairs',
      description: 'Quick and professional clothing repairs'
    }
  ]

  const portfolio = [
    { id: 1, category: 'Bridal', description: 'Elegant wedding dress' },
    { id: 2, category: 'Formal', description: 'Business attire' },
    { id: 3, category: 'Casual', description: 'Everyday wear' },
    { id: 4, category: 'Party', description: 'Party dresses' },
    { id: 5, category: 'Traditional', description: 'Traditional outfits' },
    { id: 6, category: 'Modern', description: 'Contemporary designs' }
  ]

  return (
    <div className="App">
      {/* Navigation */}
      <Navbar
        expand="lg"
        fixed="top"
        className={scrolled ? 'navbar-scrolled' : ''}
      >
        <Container>
          <Navbar.Brand href="#home" className="brand-name">
            <i className="bi bi-scissors"></i> Ashiq Tailor
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#services">Services</Nav.Link>
              <Nav.Link href="#about">About</Nav.Link>
              <Nav.Link href="#portfolio">Portfolio</Nav.Link>
              <Nav.Link href="#contact">Contact</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-overlay"></div>
        <Container className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title fade-in">
              Crafting Elegance
              <br />
              <span className="highlight">One Stitch at a Time</span>
            </h1>
            <p className="hero-subtitle fade-in-delay">
              Professional tailoring services for the modern woman
            </p>
            <div className="hero-buttons fade-in-delay-2">
              <Button href="#contact" className="btn-custom btn-primary-custom">
                Book Appointment
              </Button>
              <Button href="#services" variant="outline-light" className="btn-custom">
                Our Services
              </Button>
            </div>
          </div>
        </Container>
        <div className="scroll-indicator">
          <i className="bi bi-chevron-down"></i>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services-section">
        <Container>
          <div className="section-header">
            <h2 className="section-title">Our Services</h2>
            <p className="section-subtitle">
              We offer a wide range of tailoring services to meet all your fashion needs
            </p>
          </div>
          <Row className="g-4">
            {services.map((service, index) => (
              <Col key={index} xs={12} sm={6} md={4} className="service-col">
                <Card className="service-card h-100">
                  <Card.Body className="text-center">
                    <div className="service-icon">{service.icon}</div>
                    <Card.Title className="service-title">{service.title}</Card.Title>
                    <Card.Text className="service-description">
                      {service.description}
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} className="mb-4 mb-lg-0">
              <div className="about-image-wrapper">
                <div className="about-image"></div>
              </div>
            </Col>
            <Col lg={6}>
              <div className="about-content">
                <h2 className="section-title text-start">About Ashiq Tailor</h2>
                <p className="about-text">
                  Welcome to Ashiq Tailor, where passion meets precision. With over 15 years of
                  experience in the art of tailoring, we specialize in creating beautiful,
                  custom-fitted garments that make you look and feel amazing.
                </p>
                <p className="about-text">
                  Our skilled tailors work with the finest fabrics and pay attention to every detail,
                  ensuring that each piece is crafted to perfection. From elegant bridal wear to
                  everyday casual outfits, we bring your fashion dreams to life.
                </p>
                <div className="about-features">
                  <div className="feature-item">
                    <i className="bi bi-check-circle-fill"></i>
                    <span>15+ Years of Experience</span>
                  </div>
                  <div className="feature-item">
                    <i className="bi bi-check-circle-fill"></i>
                    <span>100% Satisfaction Guarantee</span>
                  </div>
                  <div className="feature-item">
                    <i className="bi bi-check-circle-fill"></i>
                    <span>Custom Fit Every Time</span>
                  </div>
                  <div className="feature-item">
                    <i className="bi bi-check-circle-fill"></i>
                    <span>Premium Quality Fabrics</span>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="portfolio-section">
        <Container>
          <div className="section-header">
            <h2 className="section-title">Our Work</h2>
            <p className="section-subtitle">
              A glimpse of our craftsmanship and attention to detail
            </p>
          </div>
          <Row className="g-4">
            {portfolio.map((item) => (
              <Col key={item.id} xs={12} sm={6} md={4} className="portfolio-col">
                <div className="portfolio-card">
                  <div className="portfolio-image"></div>
                  <div className="portfolio-overlay">
                    <div className="portfolio-info">
                      <h4>{item.category}</h4>
                      <p>{item.description}</p>
                    </div>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <Container>
          <div className="section-header">
            <h2 className="section-title">Get In Touch</h2>
            <p className="section-subtitle">
              Visit us or book an appointment today
            </p>
          </div>
          <Row className="g-4">
            <Col md={4}>
              <div className="contact-card">
                <div className="contact-icon">
                  <i className="bi bi-geo-alt-fill"></i>
                </div>
                <h4>Address</h4>
                <p>123 Fashion Street<br />Style City, SC 12345</p>
              </div>
            </Col>
            <Col md={4}>
              <div className="contact-card">
                <div className="contact-icon">
                  <i className="bi bi-telephone-fill"></i>
                </div>
                <h4>Phone</h4>
                <p>+1 (555) 123-4567<br />+1 (555) 123-4568</p>
              </div>
            </Col>
            <Col md={4}>
              <div className="contact-card">
                <div className="contact-icon">
                  <i className="bi bi-envelope-fill"></i>
                </div>
                <h4>Email</h4>
                <p>info@ashiqtailor.com<br />bookings@ashiqtailor.com</p>
              </div>
            </Col>
          </Row>
          <Row className="mt-5">
            <Col md={8} className="mx-auto">
              <Card className="contact-form-card">
                <Card.Body>
                  <h3 className="mb-4">Book an Appointment</h3>
                  <form>
                    <Row className="g-3">
                      <Col md={6}>
                        <input
                          type="text"
                          className="form-control form-control-custom"
                          placeholder="Your Name"
                          required
                        />
                      </Col>
                      <Col md={6}>
                        <input
                          type="email"
                          className="form-control form-control-custom"
                          placeholder="Your Email"
                          required
                        />
                      </Col>
                      <Col md={6}>
                        <input
                          type="tel"
                          className="form-control form-control-custom"
                          placeholder="Phone Number"
                          required
                        />
                      </Col>
                      <Col md={6}>
                        <input
                          type="date"
                          className="form-control form-control-custom"
                          required
                        />
                      </Col>
                      <Col md={12}>
                        <textarea
                          className="form-control form-control-custom"
                          rows="4"
                          placeholder="Message (Optional)"
                        ></textarea>
                      </Col>
                      <Col md={12}>
                        <Button type="submit" className="btn-custom btn-primary-custom w-100">
                          Send Message
                        </Button>
                      </Col>
                    </Row>
                  </form>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Footer */}
      <footer className="footer">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <p className="mb-0">
                &copy; {new Date().getFullYear()} Ashiq Tailor. All rights reserved.
              </p>
            </Col>
            <Col md={6} className="text-md-end">
              <div className="social-links">
                <a href="#" aria-label="Facebook">
                  <i className="bi bi-facebook"></i>
                </a>
                <a href="#" aria-label="Instagram">
                  <i className="bi bi-instagram"></i>
                </a>
                <a href="#" aria-label="Twitter">
                  <i className="bi bi-twitter"></i>
                </a>
                <a href="#" aria-label="Pinterest">
                  <i className="bi bi-pinterest"></i>
                </a>
              </div>
            </Col>
          </Row>
        </Container>
      </footer>
    </div>
  )
}

export default App

