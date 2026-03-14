import React from "react";
import "./Blogs.css";

const BlogInfo = [
  {
    uniqueId: 1,
    imageUrl: "Blogimage1.png",
    title: "How to Choose the Perfect Home",
    description:
      "A beginner’s guide to selecting the right house based on location, budget, amenities, and long-term investment value."
  },
  {
    uniqueId: 2,
    imageUrl: "Blogimage2.png",
    title: "Apartment vs Independent House",
    description:
      "Understand the pros and cons of apartments and independent houses before making your property decision."
  },
  {
    uniqueId: 3,
    imageUrl: "Blogimage3.png",
    title: "Tips to Buy Property on a Budget",
    description:
      "Learn practical tips to buy your dream property without exceeding your budget or compromising on quality."
  },
  {
    uniqueId: 4,
    imageUrl: "Blogimage4.png",
    title: "Things to Check Before Buying a House",
    description:
      "Important legal documents, property approvals, and inspection points you must verify before purchasing a home."
  },
  {
    uniqueId: 5,
    imageUrl: "Blogimage5.png",
    title: "Best Locations for Real Estate Investment",
    description:
      "Explore growing areas and locations that offer high return on investment for real estate buyers."
  },
  {
    uniqueId: 6,
    imageUrl: "Blogimage6.png",
    title: "Understanding Home Loan Basics",
    description:
      "A simple explanation of home loans, interest rates, EMI calculations, and loan approval processes."
  },
  {
    uniqueId: 7,
    imageUrl: "Blogimage7.png",
    title: "Luxury Homes vs Budget Homes",
    description:
      "Compare luxury properties and budget homes to decide which suits your lifestyle and financial goals."
  },
  {
    uniqueId: 8,
    imageUrl: "Blogimage8.png",
    title: "Benefits of Buying Property Online",
    description:
      "Discover how online property platforms help buyers explore listings, compare prices, and save time."
  },
  {
    uniqueId: 9,
    imageUrl: "Blogimage9.png",
    title: "Common Mistakes First-Time Buyers Make",
    description:
      "Avoid common property buying mistakes that can cost you money and cause legal complications."
  },
  {
    uniqueId: 10,
    imageUrl: "Blogimage10.png",
    title: "Future of Real Estate Market",
    description:
      "A look into how smart homes, technology, and urban development are shaping the future of real estate."
  }
];

const Blogs = () => {
  return (
    <div className="BlogContainer">
      <h1 className="Blog-title">Real Estate Blog</h1>
      <p className="Blog-subtitle">
        Latest insights, tips, and guides from the real estate world.
      </p>

      <ul className="Blog-list">
        {BlogInfo.map(eachitem => (
          <li key={eachitem.uniqueId} className="Blog-card">
            <img
              src={eachitem.imageUrl}
              className="Blogimages"
              alt={eachitem.title}
            />
            <h2>{eachitem.title}</h2>
            <p>{eachitem.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Blogs;