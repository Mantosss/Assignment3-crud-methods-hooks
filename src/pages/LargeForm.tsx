import { useState, useMemo, useCallback } from "react";

const LargeForm = () => {
  const [price, setPrice] = useState(0);
  const [qty, setQty] = useState(1);

  const totalCost = useMemo(() => {
    console.log("Calculating total...");
    return price * qty;
  }, [price, qty]);

  const handlePrice = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setPrice(Number(e.target.value));
    },
    []
  );

  const handleQty = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setQty(Number(e.target.value));
    },
    []
  );

  return (
    <div className="p-6 bg-black text-white h-screen">
      <h2 className="text-2xl font-bold mb-4">Large Form Optimizer</h2>

      <input
        type="number"
        placeholder="Price"
        className="border p-2 mb-3 w-full"
        onChange={handlePrice}
      />

      <input
        type="number"
        placeholder="Quantity"
        className="border p-2 mb-3 w-full"
        onChange={handleQty}
      />

      <p className="mt-4 text-xl">
        Total Cost: <b>{totalCost}</b>
      </p>
    </div>
  );
};

export default LargeForm;
