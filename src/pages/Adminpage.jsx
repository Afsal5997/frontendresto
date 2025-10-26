import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Swal from "sweetalert2";
import {
  addDataAPI,
  getAllDataAPI,
  deleteDataAPI,
  updateDataAPI,
} from "../service/allAPI";

function AdminPanel() {
  const [selectedTab, setSelectedTab] = useState("food");

  const [foodInput, setFoodInput] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
  });
  const [drinkInput, setDrinkInput] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
  });

  const [foodList, setFoodList] = useState([]);
  const [drinkList, setDrinkList] = useState([]);
  const [editId, setEditId] = useState(null); // currently editing item id

  // Fetch all data
  useEffect(() => {
    fetchAllItems();
  }, []);

  const fetchAllItems = async () => {
    try {
      const result = await getAllDataAPI();
      if (result?.data) {
        setFoodList(result.data.filter((item) => item.type === "food"));
        setDrinkList(result.data.filter((item) => item.type === "drink"));
      }
    } catch (err) {
      console.error("Error fetching items:", err);
    }
  };

  // Add or Update item
  const handleSubmit = async () => {
    const isFood = selectedTab === "food";
    const inputData = isFood ? foodInput : drinkInput;
    const type = isFood ? "food" : "drink";

    if (!inputData.name || !inputData.description || !inputData.price || !inputData.image) {
      Swal.fire("Error", "Please fill all fields!", "error");
      return;
    }

    try {
      if (editId) {
        // Update existing
        await updateDataAPI(editId, { ...inputData, type });
        Swal.fire("Success", `${type} updated successfully!`, "success");
        setEditId(null);
      } else {
        // Add new
        await addDataAPI({ ...inputData, type });
        Swal.fire("Success", `${type} added successfully!`, "success");
      }

      // Reset inputs
      if (isFood) setFoodInput({ name: "", description: "", price: "", image: "" });
      else setDrinkInput({ name: "", description: "", price: "", image: "" });

      fetchAllItems();
    } catch (err) {
      Swal.fire("Error", "Failed to save data", "error");
    }
  };

  // Delete item
  const handleDelete = async (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This will delete the item.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete",
    }).then(async (res) => {
      if (res.isConfirmed) {
        try {
          await deleteDataAPI(id);
          Swal.fire("Deleted!", "Item removed.", "success");
          fetchAllItems();
        } catch (err) {
          Swal.fire("Error", "Failed to delete item", "error");
        }
      }
    });
  };

  // Edit item — fill input fields
  const handleEdit = (item) => {
    setEditId(item.id);
    if (item.type === "food") {
      setSelectedTab("food");
      setFoodInput({
        name: item.name,
        description: item.description,
        price: item.price,
        image: item.image,
      });
    } else {
      setSelectedTab("drink");
      setDrinkInput({
        name: item.name,
        description: item.description,
        price: item.price,
        image: item.image,
      });
    }
  };

  return (
    <div
      style={{
        backgroundImage:
          "url(https://thumbs.dreamstime.com/b/yummy-grilled-chicken-burger-double-cutlet-fries-cola-wooden-table-side-view-hamburger-french-fast-food-concept-208658076.jpg)",
        backgroundAttachment: "fixed",
        backgroundSize: "cover",
        width: "100%",
        minHeight: "100vh",
        paddingBottom: "50px",
      }}
    >
      <div className="container pt-5 mb-5 p-4 bg-dark bg-opacity-75 rounded shadow">
        {/* Tabs */}
        <div className="d-flex justify-content-center mb-4 gap-3">
          <button
            className={`btn ${selectedTab === "food" ? "btn-warning" : "btn-outline-light"}`}
            onClick={() => setSelectedTab("food")}
          >
            Food
          </button>
          <button
            className={`btn ${selectedTab === "drink" ? "btn-info" : "btn-outline-light"}`}
            onClick={() => setSelectedTab("drink")}
          >
            Drink
          </button>
        </div>

        {/* Form */}
        <div className="mb-4">
          <h3 className="text-center text-white mb-3">
            {editId
              ? `Update ${selectedTab === "food" ? "Food" : "Drink"}`
              : `Add ${selectedTab === "food" ? "Food" : "Drink"}`}
          </h3>
          <input
            type="text"
            className="form-control mb-2"
            placeholder={`${selectedTab === "food" ? "Food Name" : "Drink Name"}`}
            value={selectedTab === "food" ? foodInput.name : drinkInput.name}
            onChange={(e) =>
              selectedTab === "food"
                ? setFoodInput({ ...foodInput, name: e.target.value })
                : setDrinkInput({ ...drinkInput, name: e.target.value })
            }
          />
          <input
            type="text"
            className="form-control mb-2"
            placeholder="Description"
            value={selectedTab === "food" ? foodInput.description : drinkInput.description}
            onChange={(e) =>
              selectedTab === "food"
                ? setFoodInput({ ...foodInput, description: e.target.value })
                : setDrinkInput({ ...drinkInput, description: e.target.value })
            }
          />
          <input
            type="number"
            className="form-control mb-2"
            placeholder="Price"
            value={selectedTab === "food" ? foodInput.price : drinkInput.price}
            onChange={(e) =>
              selectedTab === "food"
                ? setFoodInput({ ...foodInput, price: e.target.value })
                : setDrinkInput({ ...drinkInput, price: e.target.value })
            }
          />
          <input
            type="text"
            className="form-control mb-3"
            placeholder="Image URL"
            value={selectedTab === "food" ? foodInput.image : drinkInput.image}
            onChange={(e) =>
              selectedTab === "food"
                ? setFoodInput({ ...foodInput, image: e.target.value })
                : setDrinkInput({ ...drinkInput, image: e.target.value })
            }
          />

          <button
            className={`btn w-100 fw-bold ${
              selectedTab === "food" ? "btn-warning" : "btn-info"
            }`}
            onClick={handleSubmit}
          >
            {editId ? "Update" : "Add"}
          </button>
        </div>

        {/* Display items */}
        <hr className="border-light" />
        <h4 className="text-white text-center mb-4">
          {selectedTab === "food" ? "Added Food Items" : "Added Drink Items"}
        </h4>
        <div className="row">
          {(selectedTab === "food" ? foodList : drinkList).length > 0 ? (
            (selectedTab === "food" ? foodList : drinkList).map((item) => (
              <div key={item.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
                <div className="card h-100 shadow-lg border-0 rounded-4 position-relative">
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="btn btn-sm btn-danger position-absolute top-0 end-0 m-2"
                  >
                   X
                  </button>

                  <img
                    src={item.image}
                    alt={item.name}
                    className="card-img-top rounded-top-4"
                    style={{ height: "150px", objectFit: "cover" }}
                  />
                  <div className="card-body text-center">
                    <h5 className="card-title">{item.name}</h5>
                    <p className="text-muted small">{item.description}</p>
                    <p className="fw-bold text-success mb-2">₹{item.price}</p>
                    <button
                      className="btn btn-outline-primary w-100"
                      onClick={() => handleEdit(item)}
                    >
                      Edit
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <h5 className="text-center text-light">
              No {selectedTab === "food" ? "food" : "drink"} items added yet
            </h5>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminPanel;
