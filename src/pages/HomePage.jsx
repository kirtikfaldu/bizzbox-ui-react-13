import React from "react";

import ContactMapSection from "../components/ContactMapSection";
import ContactForm from "../components/ContactForm";
import FooterSection from "../components/FooterSection";
import ContactUsHero from "../components/ContactUsHero";

const HomePage = () => {
  return (
    <>
      <ContactUsHero />
      <ContactForm />
      <ContactMapSection />
      <FooterSection />
    </>
  );
};

export default HomePage;
