import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Swal from "sweetalert2";
import { getAllDataAPI } from "../service/allAPI";

function UserItems() {
  const [items, setItems] = useState([]);
  const [selectedType, setSelectedType] = useState("food"); // default view
  const [cart, setCart] = useState([]); // store selected items

  useEffect(() => {
    fetchItems();
  }, [selectedType]);

  const fetchItems = async () => {
    try {
      const result = await getAllDataAPI();
      if (result?.data) {
        const filteredItems = result.data.filter(
          (item) => item.type === selectedType
        );
        setItems(filteredItems);
      }
    } catch (err) {
      console.error("Failed to fetch items", err);
    }
  };

  const addToCart = (item) => {
    if (cart.find((cartItem) => cartItem.id === item.id)) {
      Swal.fire("Info", "Item is already in the cart!", "info");
      return;
    }
    const updatedCart = [...cart, item];
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart)); // save cart globally
    Swal.fire("Added!", `${item.name} added to cart`, "success");
  };

  return (
    <div
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1504674900247-0877df9cc836)",
        backgroundSize: "cover",
        minHeight: "100vh",
        padding: "30px",
      }}
    >
      <div className="container">
        {/* Cart Navigation Button */}
        <div className="text-center mb-4">
          {/* Option 1: simple anchor tag */}
          <a href="/cart" className="btn btn-success">
            Go to Cart 🛒 ({cart.length})
          </a>
          {/* Option 2: if using react-router-dom */}
          {/* <Link to="/cart" className="btn btn-success">
            Go to Cart 🛒 ({cart.length})
          </Link> */}
        </div>

        {/* Tab Buttons */}
        <div className="d-flex justify-content-center mb-4 gap-3">
          <button
            className={`btn ${
              selectedType === "food" ? "btn-warning" : "btn-outline-light"
            }`}
            onClick={() => setSelectedType("food")}
          >
            Food
          </button>
          <button
            className={`btn ${
              selectedType === "drink" ? "btn-info" : "btn-outline-light"
            }`}
            onClick={() => setSelectedType("drink")}
          >
            Drink
          </button>
        </div>

        <h2 className="text-white mb-4 text-center">
          {selectedType === "food"
            ? "Available Food Items"
            : "Available Drink Items"}
        </h2>

        <div className="row">
          {items.length > 0 ? (
            items.map((item) => (
              <div key={item.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
                <div className="card h-100 shadow">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="card-img-top"
                    style={{ height: "150px", objectFit: "cover" }}
                  />
                  <div className="card-body text-center d-flex flex-column">
                    <h5>{item.name}</h5>
                    <p>{item.description}</p>
                    <p className="fw-bold text-success">${item.price}</p>
                    <button
                      className={`btn mt-auto ${
                        selectedType === "food" ? "btn-warning" : "btn-info"
                      }`}
                      onClick={() => addToCart(item)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <h5 className="text-white text-center mt-5">
              No {selectedType === "food" ? "food" : "drink"} items available.
            </h5>
          )}
        </div>
      </div>
    </div>
  );
}

export default UserItems;
