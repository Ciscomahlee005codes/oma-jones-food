import React, { useState } from "react";
import Product1 from "../../assets/Acesulfame-K.jpeg";
import Product2 from "../../assets/Agar-Agar.jpeg";
import Product3 from "../../assets/Aspartame.webp";
import Product4 from "../../assets/CMC-Carboxymethyl-Cellulose-.webp";
import Product5 from "../../assets/Calcium-Propionate-25kg.avif";
import Product6 from "../../assets/Citric-Acid.jpeg";
import Product7 from "../../assets/Corn Starch.jpeg";
import Product8 from "../../assets/Ethyl-Maltol.jpeg";
import Product9 from "../../assets/Gelatin.jpeg";
import Product10 from "../../assets/Guar-Gum.jpeg";
import Product11 from "../../assets/Monosodium.jpeg";
import Product12 from "../../assets/Pectin.jpeg";
import Product13 from "../../assets/Potassium-Sorbate.jpeg";
import Product14 from "../../assets/Psyllium Husk.jpeg";
import Product15 from "../../assets/Saccharin.jpg";
import Product16 from "../../assets/Sodium-Benzoate.jpeg";
import Product17 from "../../assets/Sucralose.jpg";
import Product18 from "../../assets/Xanthan Gum.jpeg";
import Product19 from "../../assets/Yeast.jpeg";
import Product20 from "../../assets/Sodium-Metabisulfite.webp"
import "./Products.css";

interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  image: string;
}

const Products: React.FC = () => {
  const [filter, setFilter] = useState<string>("All");

  const products: Product[] = [
    // ⭐ PRESERVATIVES (4)
    {
      id: 1,
      name: "Sodium Benzoate",
      category: "Preservative",
      description:
        "An effective preservative used to prevent the growth of bacteria, yeast, and fungi in food and beverages.",
      image: Product16,
    },
    {
      id: 2,
      name: "Potassium Sorbate",
      category: "Preservative",
      description:
        "Prevents mold and yeast growth in dairy, wine, and baked goods to maintain freshness.",
      image: Product13,
    },
    {
      id: 3,
      name: "Calcium Propionate",
      category: "Preservative",
      description:
        "Widely used in bread and pastries to prevent mold and extend shelf life.",
      image: Product5,
    },
    {
      id: 4,
      name: "Sodium Metabisulfite (SMS)",
      category: "Preservative",
      description:
        "A strong preservative used in juice production, dried fruits, and food processing.",
      image: Product20,
    },

    // ⭐ STABILIZERS (4)
    {
      id: 5,
      name: "Guar Gum",
      category: "Stabilizer",
      description:
        "A natural thickener and stabilizer used in sauces, ice cream, and beverages.",
      image: Product10,
    },
    {
      id: 6,
      name: "Xanthan Gum",
      category: "Stabilizer",
      description:
        "Improves texture and consistency in dressings, sauces, and bakery products.",
      image: Product18,
    },
    {
      id: 7,
      name: "CMC (Carboxymethyl Cellulose)",
      category: "Stabilizer",
      description:
        "A popular stabilizer and thickener used in drinks, ice cream, and baked foods.",
      image: Product4,
    },
    {
      id: 8,
      name: "Pectin",
      category: "Stabilizer",
      description:
        "A natural gelling agent used in jams, jellies, yoghurts, and beverages.",
      image: Product12,
    },

    // ⭐ FLAVOR ENHANCERS (4)
    {
      id: 9,
      name: "Citric Acid",
      category: "Flavor Enhancer",
      description:
        "Adds tartness, enhances flavor, and helps preserve freshness in drinks and candies.",
      image: Product6,
    },
    {
      id: 10,
      name: "MSG (Monosodium Glutamate)",
      category: "Flavor Enhancer",
      description:
        "Boosts savory taste in soups, seasonings, snacks, and processed foods.",
      image: Product11,
    },
    {
      id: 11,
      name: "Yeast Extract",
      category: "Flavor Enhancer",
      description:
        "A natural enhancer used in noodles, snacks, and seasonings for stronger umami flavor.",
      image: Product19,
    },
    {
      id: 12,
      name: "Ethyl Maltol",
      category: "Flavor Enhancer",
      description:
        "Improves sweetness and aroma in confectioneries, beverages, and baked goods.",
      image: Product8,
    },

    // ⭐ SWEETENERS (4)
    {
      id: 13,
      name: "Sucralose",
      category: "Sweetener",
      description:
        "A calorie-free sweetener commonly used in beverages, desserts, and baked products.",
      image: Product17,
    },
    {
      id: 14,
      name: "Aspartame",
      category: "Sweetener",
      description:
        "A low-calorie sweetener used in drinks, sugar-free candies, and chewing gum.",
      image: Product3,
    },
    {
      id: 15,
      name: "Saccharin",
      category: "Sweetener",
      description:
        "A non-nutritive sweetener used in soft drinks and diet foods.",
      image: Product15,
    },
    {
      id: 16,
      name: "Acesulfame-K",
      category: "Sweetener",
      description:
        "A heat-stable sweetener used in baked goods and beverages.",
      image: Product1,
    },

    // ⭐ THICKENERS (4)
    {
      id: 17,
      name: "Gelatin",
      category: "Thickener",
      description:
        "A natural thickening agent used in desserts, jellies, and confectioneries.",
      image: Product9,
    },
    {
      id: 18,
      name: "Agar-Agar",
      category: "Thickener",
      description:
        "A vegetarian gelling agent used in puddings, jams, and drinks.",
      image: Product2,
    },
    {
      id: 19,
      name: "Corn Starch",
      category: "Thickener",
      description:
        "A versatile thickener for soups, sauces, custards, and bakery products.",
      image: Product7,
    },
    {
      id: 20,
      name: "Psyllium Husk",
      category: "Thickener",
      description:
        "A natural fiber-based thickener used in bakery and health foods.",
      image: Product14,
    },
  ];

  const filteredProducts =
    filter === "All"
      ? products
      : products.filter((p) => p.category === filter);

  return (
    <section className="products-section" id="products">
      <h2 className="products-title">
        Our <span>Products</span>
      </h2>

      <div className="filter-buttons">
        {["All", "Preservative", "Stabilizer", "Flavor Enhancer", "Sweetener", "Thickener"].map(
          (category) => (
            <button
              key={category}
              className={filter === category ? "active" : ""}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          )
        )}
      </div>

      <div className="products-grid">
        {filteredProducts.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>{product.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;
