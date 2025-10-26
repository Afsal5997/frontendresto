import React, { useEffect, useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

function AddToCart() {
  const [cart, setCart] = useState([]);

  // Load cart from localStorage
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  // Calculate total price
  const totalPrice = cart.reduce((acc, item) => acc + Number(item.price), 0);

  // Download PDF
  const downloadPDF = async () => {
    const input = document.getElementById("result");
    const canvas = await html2canvas(input, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("FoodBill.pdf");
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
        <h2 className="text-white text-center mb-4">Your Cart</h2>

        <div className="row">
          {cart.length > 0 ? (
            cart.map((item) => (
              <div key={item.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
                <div className="card h-100 shadow">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="card-img-top"
                    style={{ height: "150px", objectFit: "cover" }}
                  />
                  <div className="card-body text-center">
                    <h5>{item.name}</h5>
                    <p>{item.description}</p>
                    <p className="fw-bold text-success">₹{item.price}</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <h5 className="text-white text-center mt-5">Cart is empty.</h5>
          )}
        </div>

        {/* Bill Section */}
        <div id="result" className="mt-5">
          <div className="max-w-sm mx-auto bg-white p-6 rounded-lg shadow border border-gray-300 font-mono text-center">
            <h2 className="text-xl font-bold mb-4 border-b pb-2">Food Bill</h2>

            <div className="space-y-2 text-sm">
              {cart.length > 0 ? (
                cart.map((item, index) => (
                  <div key={index} className="border-b pb-1">
                    <div>
                      <span className="block font-semibold">Item Name:</span>
                      <span>{item.name}</span>
                    </div>
                    <div>
                      <span className="block font-semibold">Description:</span>
                      <span>{item.description}</span>
                    </div>
                    <div>
                      <span className="block font-semibold">Price:</span>
                      <span>₹{item.price}</span>
                    </div>
                  </div>
                ))
              ) : (
                <p>No items in the cart.</p>
              )}

              {cart.length > 0 && (
                <div className="font-bold border-t pt-2">
                  <span className="block">Total:</span>
                  <span>₹{totalPrice}</span>
                </div>
              )}
            </div>

            <div className="mt-6 text-xs text-gray-500 border-t pt-3">
              Thank you for your purchase!
              <br />
              Visit again 😊
            </div>
          </div>
        </div>

        {cart.length > 0 && (
          <div className="text-center mt-4">
            <button onClick={downloadPDF} className="btn btn-primary">
              Print Bill 🖨️
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default AddToCart;
