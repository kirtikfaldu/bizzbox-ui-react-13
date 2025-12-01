import React from "react";
import { Container, Breadcrumb } from "react-bootstrap";

const ContactUsHero = () => {
  return (
    <section
      style={{
        background: "#FFF9E9",
        paddingTop: "90px",     // 🔥 space increased
        paddingBottom: "70px",  // better balance
        marginTop: "80px",      // 🔥 header se niche laya
      }}
    >
      <Container className="text-center">

        {/* Breadcrumb */}
        <Breadcrumb className="justify-content-start mb-3">
          <Breadcrumb.Item href="/" className="text-muted">
            Home
          </Breadcrumb.Item>
          <Breadcrumb.Item active className="text-primary fw-semibold">
            Contact Us
          </Breadcrumb.Item>
        </Breadcrumb>

        {/* Title */}
        <h1 className="fw-bold" style={{ fontSize: "40px" }}>
          <span className="text-primary">Contact</span>{" "}
          <span className="text-dark">Us</span>
        </h1>

        {/* Subtitle */}
        <p className="mt-3 text-muted fs-5">
          We’re here to assist you with expert guidance and personalized support.
        </p>

      </Container>
    </section>
  );
};

export default ContactUsHero;
