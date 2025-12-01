import React from "react";
import { Container, Row, Col } from "react-bootstrap";

import {
  EnvelopeFill,
  TelephoneFill,
  GeoAltFill,
  Facebook,
  Instagram,
  Whatsapp,
  X,
} from "react-bootstrap-icons";

import mapImage from "../assets/images/map.png";

const ContactMapSection = () => {
  return (
    <section className="py-5">
      <Container>
        <div className="text-center mb-4">
          <small className="text-secondary">Find Us on the Map</small>
          <h2 className="fw-bold mt-2">Get in touch with us</h2>
        </div>

        <Row className="g-4 align-items-center">
          {/* Left: Map Image */}
          <Col md={7}>
            <img
              src={mapImage}
              alt="Location Map"
              width="100%"
              height="380"
              style={{ borderRadius: "20px", objectFit: "cover" }}
            />
          </Col>

          {/* Right: Contact Info Card */}
          <Col md={5}>
            <div
              className="p-4 rounded-4 shadow-sm"
              style={{ background: "#f8f9fa" }}
            >
              {/* Email */}
              <div className="d-flex align-items-center mb-4">
                <div className="icon-circle me-3">
                  <EnvelopeFill size={20} />
                </div>
                <div>
                  <h6 className="mb-1 fw-semibold">Email</h6>
                  <p className="text-secondary small m-0">
                    Logoispum@example.com
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="d-flex align-items-center mb-4">
                <div className="icon-circle me-3">
                  <TelephoneFill size={20} />
                </div>
                <div>
                  <h6 className="mb-1 fw-semibold">Phone</h6>
                  <p className="text-secondary small m-0">+91 9055555781</p>
                </div>
              </div>

              {/* Address */}
              <div className="d-flex align-items-center mb-4">
                <div className="icon-circle me-3">
                  <GeoAltFill size={20} />
                </div>
                <div>
                  <h6 className="mb-1 fw-semibold">Address</h6>
                  <p className="text-secondary small m-0">
                    2118 Thornridge Cir. Syracuse, Connecticut 35624
                  </p>
                </div>
              </div>

              {/* Social Icons */}
              <div className="d-flex gap-3 mt-3">
                <div className="social-icon">
                  <Facebook />
                </div>
                <div className="social-icon">
                  <Instagram />
                </div>
                <div className="social-icon">
                  <Whatsapp />
                </div>
                <div className="social-icon">
                  <X />
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default ContactMapSection;
