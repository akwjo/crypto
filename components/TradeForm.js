import React, { useState, useEffect } from "react";
import { io } from "socket.io-client";
import API from "../utils/api";

const socket = io("http://localhost:27017"); // Change to Render WebSocket URL in production

function TradeForm() {
  const [price, setPrice] = useState(0);
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("buy");

  useEffect(() => {
    socket.on("priceUpdate", (data) => {
      setPrice(data.BTC);
    });
    return () => socket.off("priceUpdate");
  }, []);

  const placeTrade = async () => {
    try {
      await API.post("/trade", { type, amount, price });
      alert("Trade placed successfully!");
    } catch (err) {
      alert("Error: " + err.response?.data?.error);
    }
  };

  return (
    <div className="bg-white shadow p-6 rounded-xl">
      <h2 className="text-xl font-bold mb-4">Trade BTC</h2>
      <p className="mb-2">Current Price: <span className="font-semibold">${price}</span></p>
      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="border p-2 rounded w-full mb-2"
      >
        <option value="buy">Buy</option>
        <option value="sell">Sell</option>
      </select>
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="border p-2 rounded w-full mb-2"
      />
      <button
        onClick={placeTrade}
        className="bg-blue-500 text-white px-4 py-2 rounded w-full"
      >
        Place Trade
      </button>
    </div>
  );
}

export default TradeForm;
