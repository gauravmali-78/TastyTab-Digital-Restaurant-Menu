import React from "react";
import { data } from "../restApi.json";
import { motion } from "framer-motion";

const Team = () => {
  return (
    <section className="team bg-gray-50 py-16" id="team">
      <div className="container mx-auto px-4">
        <div className="heading_section text-center mb-12">
          <h1 className="heading text-4xl font-bold mb-4">OUR TEAM</h1>
          <p className="text-lg text-gray-600 max-w-xl mx-auto">
          At the heart of our restaurant is a talented and dedicated team that brings our vision to life every single day. From our master chefs crafting exquisite dishes to our warm and attentive service staff, each team member plays a vital role in delivering a memorable dining experience.

We are more than just colleagues – we’re a family united by a shared love for food, hospitality, and excellence. Whether it’s in the kitchen, at your table, or behind the scenes, our team works tirelessly to ensure every guest feels welcomed and valued.

Let us serve you not just meals, but moments to remember.
          </p>
        </div>

        <div className="team_container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {data[0].team.map((element) => {
            return (
              <motion.div
                key={element.id}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="card bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 ease-in-out"
              >
                <img
                  src={element.image}
                  alt={element.name}
                  className="w-full h-64 object-cover rounded-lg mb-4"
                />
                <h3 className="text-xl font-semibold text-gray-800">{element.name}</h3>
                <p className="text-gray-500">{element.designation}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Team;
