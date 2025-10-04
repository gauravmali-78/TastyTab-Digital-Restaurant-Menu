import React from "react";
import { Link } from "react-router-dom";
import { HiOutlineArrowRight } from "react-icons/hi";

const About = () => {
  return (
    <>
      <section className="about" id="about">
        <div className="container">
          <div className="banner">
            <div className="top">
              <h1 className="heading">ABOUT US</h1>
              <p>The only thing we're serious about is food.</p>
            </div>
            <p className="mid">
            Welcome to Our Restaurant — where culinary passion meets soulful hospitality.
Our journey began with a simple belief: great food brings people together. From the sizzle of fresh ingredients to the aroma of handcrafted spices, every dish we create tells a story of flavor, tradition, and love.

At Our Restaurant, we don’t just serve meals — we craft experiences. Whether you're savoring a chef's special or sharing laughs over dessert, we promise a warm ambiance, heartfelt service, and food that lingers in your memory.

Come taste the extraordinary. Because here, every bite feels like home.
            </p>
            <Link
            to="/menu"
            className="inline-flex items-center text-orange-600 font-semibold hover:underline hover:text-orange-700 transition"
          >
            Explore Menu{" "}
            <span className="ml-2 text-xl">
              <HiOutlineArrowRight />
            </span>
          </Link>
          </div>
          <div className="banner">
            <img src="about.png" alt="about" />
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
