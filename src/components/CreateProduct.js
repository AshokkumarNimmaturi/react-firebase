import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { db } from "../firebaseConfig";
import {
  collection,
  addDoc,
  doc,
  setDoc,
  serverTimestamp,
} from "firebase/firestore";

const CreateProduct = () => {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [qty, setQty] = useState("");
  const [price, setPrice] = useState("");
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();

  const saveProduct = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      alert("Please enter a product name.");
      return;
    }

    const qtyNum = qty === "" ? null : Number(qty);
    const priceNum = price === "" ? null : Number(price);

    if (qty !== "" && Number.isNaN(qtyNum)) {
      alert("Quantity must be a number.");
      return;
    }
    if (price !== "" && Number.isNaN(priceNum)) {
      alert("Price must be a number.");
      return;
    }

    setSaving(true);

    try {
      const productData = {
        name: name.trim(),
        qty: qty === "" ? null : qtyNum,
        price: price === "" ? null : priceNum,
        createdAt: serverTimestamp(),
      };

      if (id && id.trim() !== "") {
        // Use custom document id (setDoc)
        const docRef = doc(db, "products", id.trim());
        await setDoc(docRef, productData);
        console.log("Saved product with custom id:", docRef.id);
      } else {
        // Use addDoc for generated id
        const colRef = collection(db, "products");
        const res = await addDoc(colRef, productData);
        console.log("Saved product with generated id:", res.id);
      }

      // Clear form and navigate to list so the new product is visible
      setId("");
      setName("");
      setQty("");
      setPrice("");

      navigate("/list");
    } catch (err) {
      console.error("Error saving product:", err);
      alert(`Failed to save product. ${err?.code ?? ""} See console.`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="container mt-4">
      <div className="card">
        <div className="card-header">
          <h1>Create Product</h1>
        </div>

        <div className="card-body">
          <form onSubmit={saveProduct}>
            <div className="mb-3">
              <label htmlFor="id" className="form-label">
                Product Id (optional)
              </label>
              <input
                id="id"
                className="form-control"
                value={id}
                onChange={(e) => setId(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label htmlFor="name" className="form-label">
                Product Name *
              </label>
              <input
                id="name"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="qty" className="form-label">
                Quantity
              </label>
              <input
                id="qty"
                type="number"
                className="form-control"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label htmlFor="price" className="form-label">
                Price
              </label>
              <input
                id="price"
                type="number"
                step="0.01"
                className="form-control"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? "Saving..." : "Save"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateProduct;
