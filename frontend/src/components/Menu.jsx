import React from 'react'
import {data} from '../restApi.json'
const Menu = () => {
  return (
    <>
      <section className='menu' id='menu'>
        <div className="container">
            <div className="heading_section">
                <h1 className="heading">POPULAR DISHES</h1>
                <p>Discover the flavors our guests can't stop talking about! 
                  From sizzling appetizers to indulgent mains and decadent desserts, 
                  our popular dishes are crafted with the freshest ingredients and a passion for perfection. 
                  Each plate tells a story—whether it's the smoky aroma of our grilled specialties or the comforting
                   richness of our creamy pastas, you're in for a taste experience that keeps you coming back for more.</p>
            </div>
            <div className="dishes_container">
                {
                    data[0].dishes.map(element => (
                        <div className="card" key={element.id}>
                                <img src={element.image} alt={element.title} />
                                <h3>{element.title}</h3>
                                <button>{element.category}</button>
                        </div>
                    ))
                }   
            </div>
        </div>
      </section>
    </>
  )
}

export default Menu
