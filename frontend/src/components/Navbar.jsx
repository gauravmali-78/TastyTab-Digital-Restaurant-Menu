import React, { useState } from "react";
import { data } from "../restApi.json";
import { Link as ScrollLink } from "react-scroll";
import { Link as RouterLink } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import { HiOutlineArrowRight } from "react-icons/hi";

const Navbar = () => {
  const [show, setShow] = useState(false);

  return (
    <>
      <nav>
        <div className="logo">TastyTab</div>
        <div className={show ? "navLinks showmenu" : "navLinks"}>
          <div className="links">
            {data[0].navbarLinks.map((element) => (
              <ScrollLink
                to={element.link}
                spy={true}
                smooth={true}
                duration={500}
                key={element.id}
              >
                {element.title}
              </ScrollLink>
            ))}
          </div>

          {/* OUR MENU Button */}
          <RouterLink
            to="/menu"
            className="menuBtn mt-4 md:mt-0 md:ml-6 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-full shadow-md transition-all duration-200"
          >
            OUR MENU
          </RouterLink>

          {/* Explore Menu Link */}
          <RouterLink
  to="/feedback"
  className="menuBtn mt-4 md:mt-0 md:ml-6 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-full shadow-md transition-all duration-200 inline-flex items-center"
>
  Happy Customer
  <span className="ml-2 text-xl">
    
  </span>
</RouterLink>

<RouterLink
  to="/register"
  className="menuBtn mt-4 md:mt-0 md:ml-6 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-full shadow-md transition-all duration-200 inline-flex items-center"
>
  Register
  <span className="ml-2 text-xl">
    
  </span>
</RouterLink>


        </div>

        <div className="hamburger" onClick={() => setShow(!show)}>
          <GiHamburgerMenu />
        </div>
      </nav>
    </>
  );
};

export default Navbar;
