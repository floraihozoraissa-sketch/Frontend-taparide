import React from "react";
import { useParams, Link } from "react-router-dom";

const COPY = {
  about: {
    title: "About TapaRide",
    body: "We build reliable digital transport and logistics tools for inter-city travel and delivery."
  },
  careers: {
    title: "Careers",
    body: "Join our team and help us improve mobility and parcel services across Rwanda."
  },
  partners: {
    title: "Partner With Us",
    body: "We work with transport operators and logistics partners to deliver trusted service."
  },
  corporate: {
    title: "Corporate Accounts",
    body: "Business account tools for staff travel management and enterprise parcel operations."
  },
  app: {
    title: "Mobile App",
    body: "App download links and release details will be available here."
  },
  privacy: {
    title: "Privacy Policy",
    body: "Your privacy policy content will be published on this page."
  },
  terms: {
    title: "Terms of Service",
    body: "Terms and platform usage rules will be published on this page."
  }
};

function InfoPage() {
  const { slug } = useParams();
  const content = COPY[slug] || {
    title: "Information",
    body: "This page is under preparation."
  };

  return (
    <section className="info-page">
      <div className="info-card">
        <h2>{content.title}</h2>
        <p>{content.body}</p>
        <Link to="/support">Contact Support</Link>
      </div>
    </section>
  );
}

export default InfoPage;
