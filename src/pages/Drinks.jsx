import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Swal from "sweetalert2";
import {
  addDataAPI,
  getAllDataAPI,
  deleteDataAPI,
  updateDataAPI,
} from "../service/allAPI";

function Drinks() {
  const [drinkInput, setDrinkInput] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
  });
  const [drinkItems, setDrinkItems] = useState([]);
  const [editId, setEditId] = useState(null);
  const [btnText, setBtnText] = useState("Add Drink");

  // ✅ Fetch all drinks
  const fetchAllDrinks = async () => {
    try {
      const result = await getAllDataAPI();
      console.log("Fetched Drinks:", result);
      setDrinkItems(result);
    } catch (error) {
      console.error("Error fetching drinks:", error);
    }
  };

  useEffect(() => {
    fetchAllDrinks();
  }, []);

  // ✅ Add or Update Drink
  const handleAddDrink = async () => {
    const { name, description, price, image } = drinkInput;
    if (!name || !description || !price || !image) {
      Swal.fire("Error", "Please fill all fields!", "error");
      return;
    }
    try {
      if (editId) {
        await updateDataAPI(editId, drinkInput);
        Swal.fire("Updated!", "Drink updated successfully!", "success");
        setEditId(null);
        setBtnText("Add Drink");
      } else {
        await addDataAPI(drinkInput);
        Swal.fire("Added!", "Drink added successfully!", "success");
      }
      setDrinkInput({ name: "", description: "", price: "", image: "" });
      fetchAllDrinks();
    } catch (err) {
      console.error("Error adding/updating:", err);
      Swal.fire("Error", "Something went wrong!", "error");
    }
  };

  // ✅ Delete Drink
  const deleteDrinkItem = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });
    if (confirm.isConfirmed) {
      await deleteDataAPI(id);
      Swal.fire("Deleted!", "Your drink has been deleted.", "success");
      fetchAllDrinks();
    }
  };

  // ✅ Edit Drink
  const editDrinkItem = (item) => {
    setDrinkInput({
      name: item.name,
      description: item.description,
      price: item.price,
      image: item.image,
    });
    setEditId(item.id);
    setBtnText("Update Drink");
  };

  return (
    <div
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1585030620562-34b1271f71c8?auto=format&fit=crop&w=1470&q=80)",
        backgroundAttachment: "fixed",
        backgroundSize: "cover",
        width: "100%",
        minHeight: "100vh",
        paddingBottom: "50px",
      }}
    >
      {/* Overlay Container */}
      <div
        className="container pt-5 mb-5 p-4"
        style={{
          backgroundColor: "rgba(0, 0, 0, 0.7)",
          borderRadius: "10px",
        }}
      >
        <h3 className="mb-4 text-info fw-bold text-center">
          Add Drink Item
        </h3>

        {/* Input Form */}
        <div className="mb-4 bg-light p-4 rounded shadow">
          <input
            type="text"
            className="form-control mb-2"
            placeholder="Drink Name"
            value={drinkInput.name}
            onChange={(e) =>
              setDrinkInput({ ...drinkInput, name: e.target.value })
            }
          />
          <input
            type="text"
            className="form-control mb-2"
            placeholder="Description"
            value={drinkInput.description}
            onChange={(e) =>
              setDrinkInput({ ...drinkInput, description: e.target.value })
            }
          />
          <input
            type="number"
            className="form-control mb-2"
            placeholder="Price"
            value={drinkInput.price}
            onChange={(e) =>
              setDrinkInput({ ...drinkInput, price: e.target.value })
            }
          />
          <input
            type="text"
            className="form-control mb-2"
            placeholder="Image URL"
            value={drinkInput.image}
            onChange={(e) =>
              setDrinkInput({ ...drinkInput, image: e.target.value })
            }
          />
          <button
            className="btn btn-info w-100 fw-bold"
            onClick={handleAddDrink}
          >
            {btnText}
          </button>
        </div>

        {/* Drink Cards */}
        <div className="row">
          {drinkItems && drinkItems.length > 0 ? (
            drinkItems.map((item) => (
              <div key={item.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
                <div
                  className="card h-100 shadow-lg border-0 p-2"
                  style={{
                    backgroundColor: "rgba(255,255,255,0.95)",
                    position: "relative",
                  }}
                >
                  <img
                    src={item.image}
                    className="card-img-top"
                    alt={item.name}
                    style={{
                      height: "160px",
                      objectFit: "cover",
                      borderTopLeftRadius: "10px",
                      borderTopRightRadius: "10px",
                    }}
                  />
                  <div className="card-body d-flex flex-column justify-content-between">
                    <div>
                      <h5 className="card-title text-dark fw-bold">
                        {item.name}
                      </h5>
                      <p className="card-text text-secondary">
                        {item.description}
                      </p>
                      <p className="fw-bold text-success">${item.price}</p>
                    </div>
                    <div className="d-flex justify-content-between mt-3">
                      <button
                        className="btn btn-info btn-sm fw-bold shadow"
                        onClick={() => editDrinkItem(item)}
                      >
                        ✏️ Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm fw-bold shadow"
                        onClick={() => deleteDrinkItem(item.id)}
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <h5 className="text-white text-center mt-5">
              No drinks added yet 🥤
            </h5>
          )}
        </div>
      </div>
    </div>
  );
}

export default Drinks;
