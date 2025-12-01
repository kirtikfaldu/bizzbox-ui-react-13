import React from "react";
import { Form, Row, Col, Button, InputGroup } from "react-bootstrap";
import { Person, Envelope, Telephone, Briefcase } from "react-bootstrap-icons";

const ContactForm = () => {
  return (
    <Form className="p-4 rounded-4" style={{ maxWidth: "900px", margin: "0 auto" }}>
      
      <Row className="mb-3">
        {/* Name */}
        <Col md={6}>
          <div className="position-relative">
            <Person
              className="position-absolute"
              style={{ top: "50%", left: "15px", transform: "translateY(-50%)", color: "#888" }}
            />
            <Form.Control
              type="text"
              placeholder="Your name"
              className="border-0 rounded-pill shadow-sm ps-5"
              style={{ background: "#F4F5F7" }}
            />
          </div>
        </Col>

        {/* Company */}
        <Col md={6}>
          <div className="position-relative">
            <Briefcase
              className="position-absolute"
              style={{ top: "50%", left: "15px", transform: "translateY(-50%)", color: "#888" }}
            />
            <Form.Control
              type="text"
              placeholder="Your company"
              className="border-0 rounded-pill shadow-sm ps-5"
              style={{ background: "#F4F5F7" }}
            />
          </div>
        </Col>
      </Row>

      <Row className="mb-3">
        {/* Email */}
        <Col md={6}>
          <div className="position-relative">
            <Envelope
              className="position-absolute"
              style={{ top: "50%", left: "15px", transform: "translateY(-50%)", color: "#888" }}
            />
            <Form.Control
              type="email"
              placeholder="Your email"
              className="border-0 rounded-pill shadow-sm ps-5"
              style={{ background: "#F4F5F7" }}
            />
          </div>
        </Col>

        {/* Mobile */}
        <Col md={6}>
          <div className="position-relative">
            <Telephone
              className="position-absolute"
              style={{ top: "50%", left: "15px", transform: "translateY(-50%)", color: "#888" }}
            />
            <Form.Control
              type="text"
              placeholder="Your mobile number"
              className="border-0 rounded-pill shadow-sm ps-5"
              style={{ background: "#F4F5F7" }}
            />
          </div>
        </Col>
      </Row>

      {/* Message Box */}
      <Form.Group className="mb-4">
        <div className="position-relative">
          <Form.Control
            as="textarea"
            rows={5}
            placeholder="Enter message..."
            className="border-0 shadow-sm rounded-4 p-3"
            style={{ resize: "none", background: "#F4F5F7" }}
          />
        </div>
      </Form.Group>

      <Button
        type="submit"
        className="w-100 rounded-pill py-2"
        style={{ background: "#1eadff", border: "none" }}
      >
        Send
      </Button>
    </Form>
  );
};

export default ContactForm;
