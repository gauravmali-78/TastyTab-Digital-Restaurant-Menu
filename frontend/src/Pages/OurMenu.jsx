import React from "react";
import { FaUtensils, FaPizzaSlice, FaIceCream, FaStar } from "react-icons/fa";
import './OurMenu.css';


const OurMenu = () => {
  const menuItems = [
    {
      id: 1,
      category: "Starters",
      name: "Grilled Chicken Tikka",
      description: "Juicy grilled chicken marinated in an aromatic blend of spices, served with tangy mint chutney. A perfect light start to your meal.",
      ingredients: "Chicken, Yogurt, Garam Masala, Turmeric, Mint",
      preparation: "Grilled to perfection on a charcoal flame for that smoky aroma.",
      foodPairing: "Pair with fresh cucumber raita and naan.",
      price: "₹500",
      special: true,
    },
    {
      id: 1,
      category: "Starters",
      name: "Dahi Vada",
      description: " Fluffy, tender, soft, tangy and sweet Dahi Vada are a combination of all your favorite flavors and textures in one tasty snack.",
      ingredients: "Lentils, Yogurt, Chutney",
      preparation: "Fry the vada in batches until crisp and golden. I prefer to use a spoon.",
      foodPairing: "Sprinkle dahi vada with a few pinches of red chili powder or cayenne",
      price: "₹250",
      special: true,
    },
    {
      id: 2,
      category: "Mains",
      name: "Butter Paneer",
      description: "Soft cottage cheese cubes cooked in a rich, creamy tomato-butter gravy, seasoned with aromatic spices. A vegetarian delight!",
      ingredients: "Paneer, Tomatoes, Butter, Cream, Garam Masala",
      preparation: "Simmered slowly to bring out the depth of flavors and the creaminess.",
      foodPairing: "Best enjoyed with steamed basmati rice or butter naan.",
      price: "₹100",
      special: false,
    },
    {
      id: 3,
      category: "Mains",
      name: "Classic Margherita Pizza",
      description: "A traditional favorite, with a simple yet flavorful combination of fresh mozzarella, tangy tomato sauce, and fragrant basil.",
      ingredients: "Mozzarella, Tomatoes, Basil, Olive Oil, Pizza Dough",
      preparation: "Baked in a wood-fired oven for a crispy crust and a deliciously smoky flavor.",
      foodPairing: "Pair with a chilled glass of white wine or a lemon iced tea.",
      price: "₹200",
      special: false,
    },
    {
      id: 4,
      category: "Desserts",
      name: "Sizzling Brownie",
      description: "A decadent chocolate brownie served on a sizzling plate, topped with a scoop of vanilla ice cream and drizzled with chocolate sauce.",
      ingredients: "Flour, Cocoa Powder, Butter, Brown Sugar, Chocolate Chips, Vanilla Ice Cream",
      preparation: "Baked to fudgy perfection and served sizzling for that extra indulgence.",
      foodPairing: "Enjoy with a warm cup of coffee or a scoop of raspberry sorbet.",
      price: "₹100",
      special: false,
    },
  ];

  const categories = [
    { name: "Starters", icon: <FaUtensils /> },
    { name: "Mains", icon: <FaPizzaSlice /> },
    { name: "Desserts", icon: <FaIceCream /> },
  ];

  return (
    <section className="our-menu py-20 px-8 bg-gradient-to-r from-yellow-300 to-orange-400 min-h-screen font-sans">
      <div className="container mx-auto text-center">
        <h1 className="text-6xl font-extrabold text-white mb-16 tracking-wide shadow-lg drop-shadow-xl transform transition-all duration-500 hover:scale-105">
          Our Menu
        </h1>

        <div className="space-y-20">
          {categories.map((category) => (
            <div key={category.name}>
              <div className="flex justify-center items-center mb-8">
                <div className="text-6xl text-orange-600 mr-5 hover:text-orange-800 transition-all duration-300">
                  {category.icon}
                </div>
                <h2 className="text-4xl font-semibold text-gray-900">{category.name}</h2>
              </div>

              <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {menuItems
                  .filter((item) => item.category === category.name)
                  .map((item) => (
                    <div
                      key={item.id}
                      className="bg-white p-8 rounded-lg shadow-2xl transition-transform transform duration-300 hover:scale-105 hover:shadow-2xl relative"
                    >
                      {item.special && (
                        <div className="absolute top-4 right-4 bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-full text-xs font-semibold flex items-center shadow-lg transform transition-all duration-300 hover:scale-105">
                          <FaStar className="mr-2" />
                          Chef's Special
                        </div>
                      )}

                      <h3 className="text-2xl font-semibold text-gray-800 mb-4">{item.name}</h3>
                      <p className="text-sm text-gray-600 mb-4">{item.description}</p>
                      <p className="text-sm text-gray-500 mb-2">
                        <strong>Ingredients:</strong> {item.ingredients}
                      </p>
                      <p className="text-sm text-gray-500 mb-2">
                        <strong>Preparation:</strong> {item.preparation}
                      </p>
                      <p className="text-sm text-gray-500 mb-4">
                        <strong>Food Pairing:</strong> {item.foodPairing}
                      </p>
                      <p className="text-xl font-semibold text-orange-500">{item.price}</p>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurMenu;
