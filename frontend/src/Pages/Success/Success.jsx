import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { HiOutlineArrowNarrowRight } from "react-icons/hi";

const Success = () => {
  const [countdown, setCountdown] = useState(10);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prevCount) => {
        if (prevCount <= 1) {
          clearInterval(timer);
          navigate("/");
          return 0;
        }
        return prevCount - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [navigate]);

  return (
    <section className="notFound">
      <div className="container text-center py-10">
        <img src="/sandwich.png" alt="Success" className="mx-auto mb-4 w-40" />
        <h1 className="text-2xl font-semibold mb-2">
          Redirecting to Home in {countdown} second{countdown !== 1 ? "s" : ""}...
        </h1>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-blue-600 hover:underline mt-4"
        >
          Back to Home <HiOutlineArrowNarrowRight />
        </Link>
      </div>
    </section>
  );
};

export default Success;
