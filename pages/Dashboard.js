import React, { useEffect, useState } from "react";
import API from "../utils/api";
import TradeForm from "../components/TradeForm";

function Dashboard() {
  const [wallet, setWallet] = useState(null);

  useEffect(() => {
    const fetchWallet = async () => {
      const { data } = await API.get("/wallet");
      setWallet(data);
    };
    fetchWallet();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      {wallet ? (
        <div className="mb-6 bg-white p-4 rounded shadow">
          <p><strong>Balance:</strong> ${wallet.balance.toFixed(2)}</p>
        </div>
      ) : (
        <p>Loading wallet...</p>
      )}
      <TradeForm />
    </div>
  );
}

export default Dashboard;
