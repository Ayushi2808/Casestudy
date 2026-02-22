import React from "react";
import type { Asset } from "./Task1";

type Props = {
  assets: Asset[];
};

const Portfolio: React.FC<Props> = ({ assets }) => {
  const totalValue = assets.reduce((sum, a) => sum + a.value, 0);
  const avgChange = assets.length > 0 ? assets.reduce((sum, a) => sum + a.change, 0) / assets.length : 0;

  return (
    <div style={{ border: "1px solid gray", padding: "10px", margin: "10px 0" }}>
      <h3>Portfolio Summary</h3>
      <p>Total Value: ${totalValue.toFixed(2)}</p>
      <p>Average Change: {avgChange.toFixed(2)}%</p>
    </div>
  );
};

export default Portfolio;