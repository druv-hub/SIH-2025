import React, { useState } from "react";
import Card from "./Card";
import Input from "./Input";
import Button from "./Button";
import { listProduce } from "../api";   // <-- IMPORT API CALL
import { useParams } from "react-router-dom";

const ProduceSellingSection = ({ crop }) => {
  const { id: farmId } = useParams();   // farm ID from URL

  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit() {
    setError("");
    setLoading(true);
    setResult(null);

    const payload = {
      crop_type: crop,
      quantity: Number(quantity),
      market_rate: Number(price),
    };

    try {
      const res = await listProduce(farmId, payload);
      setResult(res.data); // Backend returns profit calc
    } catch (err) {
      console.error(err);
      setError("Unable to calculate profit.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <h3 className="text-xl font-semibold mb-4">Sell Your Produce</h3>

      <div className="space-y-4">
        <Input
          label={`Quantity of ${crop} (in quintals)`}
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          placeholder="e.g., 100"
        />

        <Input
          label="Price per quintal (₹)"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="e.g., 2000"
        />

        <Button onClick={handleSubmit} disabled={loading}>
          {loading ? "Submitting..." : "Submit for Sale"}
        </Button>

        {error && <p className="text-red-600">{error}</p>}

        {result && (
          <div className="mt-4 bg-green-50 p-3 rounded-md">
            <p><strong>Revenue:</strong> ₹{result.revenue}</p>
            <p><strong>Platform Fee (1%):</strong> ₹{result.platform_fee}</p>
            <p className="text-green-700 font-bold">
              Estimated Profit: ₹{result.estimated_profit}
            </p>
          </div>
        )}
      </div>
    </Card>
  );
};

export default ProduceSellingSection;
