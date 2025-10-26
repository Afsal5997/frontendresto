import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Swal from "sweetalert2";
import { addDataAPI, getAllDataAPI, deleteDataAPI, updateDataAPI } from "../service/allAPI";

function Food() {
  const [foodInput, setFoodInput] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
  });

  const [foodItems, setFoodItems] = useState([]);
  const [editId, setEditId] = useState(null);
  const [btnText, setBtnText] = useState("Add Food");

  // ✅ Fetch foods from API
  const fetchAllFoods = async () => {
    try {
      const result = await getAllDataAPI();
      setFoodItems(result.data);
    } catch (error) {
      console.error("Error fetching foods:", error);
    }
  };

  useEffect(() => {
    fetchAllFoods();
  }, []);

  // ✅ Add or Update Food
  const handleAddFood = async () => {
    const { name, description, price, image } = foodInput;
    if (!name || !description || !price || !image) {
      Swal.fire("Error", "Please fill all fields!", "error");
      return;
    }

    try {
      if (editId) {
        // update food
        await updateDataAPI(editId, foodInput);
        Swal.fire("Updated!", "Food updated successfully!", "success");
        setEditId(null);
        setBtnText("Add Food");
      } else {
        // add new food
        await addDataAPI(foodInput);
        Swal.fire("Added!", "Food added successfully!", "success");
      }

      setFoodInput({ name: "", description: "", price: "", image: "" });
      fetchAllFoods();
    } catch (err) {
      console.error("Error adding/updating:", err);
      Swal.fire("Error", "Something went wrong!", "error");
    }
  };

  // ✅ Delete food item
  const deleteFoodItem = async (id) => {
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
      Swal.fire("Deleted!", "Your food has been deleted.", "success");
      fetchAllFoods();
    }
  };

  // ✅ Edit food item
  const editFoodItem = (item) => {
    setFoodInput({
      name: item.name,
      description: item.description,
      price: item.price,
      image: item.image,
    });
    setEditId(item.id);
    setBtnText("Update Food");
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
      <div className="container pt-5 mb-5 p-4">
        <h3 className="mb-4 text-white">Add Food Item</h3>

        {/* Input form */}
        <div className="mb-4">
          <input
            type="text"
            name="name"
            className="form-control mb-2"
            placeholder="Food Name"
            value={foodInput.name}
            onChange={(e) => setFoodInput({ ...foodInput, name: e.target.value })}
          />
          <input
            type="text"
            name="description"
            className="form-control mb-2"
            placeholder="Description"
            value={foodInput.description}
            onChange={(e) =>
              setFoodInput({ ...foodInput, description: e.target.value })
            }
          />
          <input
            type="number"
            name="price"
            className="form-control mb-2"
            placeholder="Price"
            value={foodInput.price}
            onChange={(e) => setFoodInput({ ...foodInput, price: e.target.value })}
          />
          <input
            type="text"
            name="image"
            className="form-control mb-2"
            placeholder="Image URL"
            value={foodInput.image}
            onChange={(e) => setFoodInput({ ...foodInput, image: e.target.value })}
          />
          <button className="btn btn-warning mt-2" onClick={handleAddFood}>
            {btnText}
          </button>
        </div>

        {/* Food cards */}
        <div className="row">
          {foodItems.length > 0 ? (
            foodItems.map((item) => (
              <div key={item.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
                <div className="card h-100 shadow-sm ">
                  <img
                    src={item.image}
                    className="card-img-top"
                    alt={item.name}
                    style={{ height: "150px", objectFit: "cover" }}
                  />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{item.name}</h5>
                    <p className="card-text">{item.description}</p>
                    <p className="fw-bold">${item.price}</p>

                    <div className="mt-auto d-flex justify-content-between">
                      <button
                        className="btn btn-sm btn-warning"
                        onClick={() => editFoodItem(item)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => deleteFoodItem(item.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <h5 className="text-white text-center mt-5">
              No food items added yet 🍽️
            </h5>
          )}
        </div>
      </div>
    </div>
  );
}

export default Food;
