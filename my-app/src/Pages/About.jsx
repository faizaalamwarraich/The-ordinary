import React from "react";
import "./Styles/About.css";
import about1Image from "../Component/Assets/about1.jpg"; // Importing the image
import about2Image from "../Component/Assets/about2.jpg";

const About = () => {
  return (
    <div className="about-container">
      {/* Top Section */}
      <div className="about-top">
        <div className="about-text">
          <h1>Welcome to Our AI-Powered Skincare Store</h1>
          <p>At Skincare AI, we believe that beauty isn’t one-size-fits-all. That’s why we’ve combined the power of artificial intelligence with expert skincare knowledge to create a revolutionary e-commerce platform. Our goal is to help you find the perfect skincare products tailored to your unique skin concerns.</p>
        </div>
        <div
          className="about-image about-img-top"
          style={{ backgroundImage: `url(${about1Image})` }} // Setting background image inline
        ></div>
      </div>

      {/* Middle Section */}
      <div className="about-middle">
        <div className="about-left">
          <h1 className="vertical-text">Who We Are</h1>
        </div>
        <div className="about-content">
          <p>
            Since our inception, we have been committed to helping individuals achieve healthier skin through AI-driven technology. Our platform offers a personalized shopping experience where users can browse products, chat with an AI-powered skincare assistant, and receive recommendations based on their specific skin needs.</p>
          <p>Our intelligent chatbot allows you to interact via text or images, analyzing your skin concerns and recommending the best products. Backed by advanced AI models, cloud technology, and an extensive skincare database, we provide precise, science-backed skincare advice at your fingertips.</p>
        </div>
        <div className="about-right"></div>
      </div>

      {/* Bottom Section */}
      <div className="about-bottom">
        <div className="about-img-bottom" style={{ backgroundImage: `url(${about2Image})`}}></div>
        <div className="about-goal">
          <p>Our mission is to empower users with knowledge and technology, ensuring they make informed decisions about their skincare. By leveraging advanced AI-driven analysis, we help individuals understand their unique skin concerns and needs. Our intelligent system provides personalized product recommendations tailored to each user, making skincare shopping more precise and effective. With expert-backed insights and an intuitive digital experience, we strive to make high-quality skincare accessible, helping everyone achieve healthier, more radiant skin effortlessly.</p>
        </div>
      </div>
    </div>
  );
};

export default About;
