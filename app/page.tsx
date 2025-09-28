"use client"
import React, { useState } from "react";
// import "./App.css";

const products = [
  {
    id: 1,
    name: "iPhone 14",
    brand: "Apple",
    price: "$799",
    image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRzkFwH_SQaRtBsBtQ4SzwpznDzdcHGz1zMOBTYJ09U3Ug-uwgWNWHMdNI8r5mx4-PShfPSk3bLuwSibhnN8x2ds2ODzRS9pM-UkFvEiNf-IffzSuP-9hXQKSAasN7HduoVPWi2XasWxxk&usqp=CAc",
    features: ["6.1-inch Display", "A15 Bionic", "5G Support"],
  },
  {
    id: 2,
    name: "Galaxy S22",
    brand: "Samsung",
    price: "$699",
    image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRzkFwH_SQaRtBsBtQ4SzwpznDzdcHGz1zMOBTYJ09U3Ug-uwgWNWHMdNI8r5mx4-PShfPSk3bLuwSibhnN8x2ds2ODzRS9pM-UkFvEiNf-IffzSuP-9hXQKSAasN7HduoVPWi2XasWxxk&usqp=CAc",
    features: ["6.2-inch Display", "Snapdragon 8 Gen1", "120Hz Screen"],
  },
  {
    id: 3,
    name: "Pixel 7",
    brand: "Google",
    price: "$599",
    image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRzkFwH_SQaRtBsBtQ4SzwpznDzdcHGz1zMOBTYJ09U3Ug-uwgWNWHMdNI8r5mx4-PShfPSk3bLuwSibhnN8x2ds2ODzRS9pM-UkFvEiNf-IffzSuP-9hXQKSAasN7HduoVPWi2XasWxxk&usqp=CAc",
    features: ["6.3-inch Display", "Google Tensor", "Great Camera"],
  },
  {
    id: 4,
    name: "OnePlus 11",
    brand: "OnePlus",
    price: "$649",
    image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRzkFwH_SQaRtBsBtQ4SzwpznDzdcHGz1zMOBTYJ09U3Ug-uwgWNWHMdNI8r5mx4-PShfPSk3bLuwSibhnN8x2ds2ODzRS9pM-UkFvEiNf-IffzSuP-9hXQKSAasN7HduoVPWi2XasWxxk&usqp=CAc",
    features: ["6.7-inch AMOLED", "Snapdragon 8 Gen2", "80W Charging"],
  },
  {
    id: 5,
    name: "Xiaomi 12",
    brand: "Xiaomi",
    price: "$549",
    image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRzkFwH_SQaRtBsBtQ4SzwpznDzdcHGz1zMOBTYJ09U3Ug-uwgWNWHMdNI8r5mx4-PShfPSk3bLuwSibhnN8x2ds2ODzRS9pM-UkFvEiNf-IffzSuP-9hXQKSAasN7HduoVPWi2XasWxxk&usqp=CAc",
    features: ["6.28-inch AMOLED", "Snapdragon 8 Gen1", "67W Fast Charge"],
  },
  {
    id: 6,
    name: "Oppo Find X5",
    brand: "Oppo",
    price: "$599",
    image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRzkFwH_SQaRtBsBtQ4SzwpznDzdcHGz1zMOBTYJ09U3Ug-uwgWNWHMdNI8r5mx4-PShfPSk3bLuwSibhnN8x2ds2ODzRS9pM-UkFvEiNf-IffzSuP-9hXQKSAasN7HduoVPWi2XasWxxk&usqp=CAc",
    features: ["6.55-inch AMOLED", "Dimensity 9000", "80W Fast Charge"],
  },
];

function App() {
  const [compareList, setCompareList] = useState([]);

  const toggleCompare = (product:any) => {
    if (compareList.find((p) => p.id === product.id)) {
      setCompareList(compareList.filter((p) => p.id !== product.id));
    } else if (compareList.length < 3) {
      setCompareList([...compareList, product]);
    }
  };

  const clearCompare = () => setCompareList([]);

  return (
    <div className="app">
      <h1>Product Comparison</h1>

      <div className="grid">
        {products.map((p) => (
          <div key={p.id} className="card">
            <img src={p.image} alt={p.name} />
            <h3>{p.name}</h3>
            <p>{p.brand}</p>
            <p>{p.price}</p>
            <ul>
              {p.features.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
            <button onClick={() => toggleCompare(p)}>
              {compareList.find((item) => item.id === p.id)
                ? "Remove"
                : "Add to Compare"}
            </button>
          </div>
        ))}
      </div>

      {compareList.length >= 2 && (
        <div className="compare">
          <h2>Comparison</h2>
          <button onClick={clearCompare}>Clear All</button>
          <div className="compare-grid">
            {compareList.map((p) => (
              <div key={p.id} className="compare-card">
                <img src={p.image} alt={p.name} />
                <h3>{p.name}</h3>
                <p>{p.brand}</p>
                <p>{p.price}</p>
                <ul>
                  {p.features.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
                <button onClick={() => toggleCompare(p)}>Remove</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
