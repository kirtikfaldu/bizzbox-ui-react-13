import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  FaMapMarkerAlt,
  FaLinkedinIn,
  FaFacebookF,
  FaWhatsapp,
  FaYoutube,
  FaEnvelope,
  FaPhoneAlt,
} from "react-icons/fa";

import logo from "../assets/images/logo.png";

const Footer = () => {
  return (
    <>
      {/* Main Footer */}
      <footer className="footer-section py-5">
        <div className="footer-overlay">
          <Container>
            <Row className="gy-4">

              {/* Left Section */}
              <Col xs={12} md={6}>
                <img
                  src={logo}
                  alt="BizBox Logo"
                  className="mb-3 footer-logo"
                  style={{ maxWidth: "160px" }}
                />
                <p className="small text-white-50 pe-md-5">
                  Our team of experts delivers customized strategies and
                  actionable solutions to help your business overcome challenges,
                  optimize operations, and achieve long-term growth.
                </p>

                {/* Social Icons */}
                <div className="social-icons mt-3 d-flex gap-3">
                  <a href="#"><FaLinkedinIn /></a>
                  <a href="#"><FaFacebookF /></a>
                  <a href="#"><FaWhatsapp /></a>
                  <a href="#"><FaYoutube /></a>
                </div>
              </Col>

              {/* Company Links */}
              <Col xs={6} md={2}>
                <h5 className="fw-semibold mb-3 text-white">Company</h5>
                <ul className="list-unstyled footer-links">
                  <li><a href="#">Our Team</a></li>
                  <li><a href="#">About Us</a></li>
                  <li><a href="#">Mission & Vision</a></li>
                  <li><a href="#">Blogs</a></li>
                  <li><a href="#">Plan & Pricing</a></li>
                </ul>
              </Col>

              {/* Services */}
              <Col xs={6} md={2}>
                <h5 className="fw-semibold mb-3 text-white">Services</h5>
                <ul className="list-unstyled footer-links">
                  <li><a href="#">Corporate Finance</a></li>
                  <li><a href="#">Advanced Analysis</a></li>
                  <li><a href="#">Business Consultancy</a></li>
                  <li><a href="#">Business Analysis</a></li>
                  <li><a href="#">Research Planning</a></li>
                  <li><a href="#">Partnership System</a></li>
                </ul>
              </Col>

              {/* Contact */}
              <Col xs={12} md={2} className="text-md-start text-center">
                <h5 className="fw-semibold mb-3 text-white">Contact Us</h5>
                <ul className="list-unstyled contact-info mt-3">
                  <li>
                    <FaMapMarkerAlt className="me-2" />  
                    123 Business Street, Ahmedabad
                  </li>
                  <li>
                    <FaEnvelope className="me-2" /> bizbox@email.com
                  </li>
                  <li>
                    <FaPhoneAlt className="me-2" /> +91 98765 43210
                  </li>
                </ul>
              </Col>

            </Row>
          </Container>
        </div>
      </footer>

      {/* Sub Footer */}
      <div
        className="sub-footer text-center py-3 text-light"
        style={{
          borderTop: "1px solid rgba(255,255,255,0.2)",
          background: "#000",
        }}
      >
        <Container>
          <p className="mb-0 small">
            Copyright © 2024. All Rights Reserved
          </p>
        </Container>
      </div>
    </>
  );
};

export default Footer;
