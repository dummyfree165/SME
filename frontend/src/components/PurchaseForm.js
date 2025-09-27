import React, { useState } from "react";

function PurchaseForm() {
  const [item, setItem] = useState("");
  const [amount, setAmount] = useState("");
  const [purpose, setPurpose] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Request Submitted:\nItem: ${item}\nAmount: ${amount}\nPurpose: ${purpose}`);
    setItem("");
    setAmount("");
    setPurpose("");
  };

  return (
    <div style={{ maxWidth: "400px", margin: "20px auto" }}>
      <h2>Submit Purchase Request</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Item Requested:</label>
          <input type="text" value={item} onChange={(e) => setItem(e.target.value)} required />
        </div>
        <div>
          <label>Amount:</label>
          <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} required />
        </div>
        <div>
          <label>Purpose:</label>
          <input type="text" value={purpose} onChange={(e) => setPurpose(e.target.value)} required />
        </div>
        <button type="submit" style={{ marginTop: "10px" }}>Submit Request</button>
      </form>
    </div>
  );
}

export default PurchaseForm;