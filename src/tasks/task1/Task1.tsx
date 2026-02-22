import React, { useState } from "react";
import Portfolio from "./Portfolio";
import AssetEditor from "./AssetEditor";

export type Asset = {
  name: string;
  symbol: string;
  value: number;
  change: number;
};

const Task1: React.FC = () => {
  const [assets, setAssets] = useState<Asset[]>([]);

  const handleUpdate = (newAsset: Asset) => {
    setAssets((prev) => [...prev, newAsset]);
  };

  return (
    <div>
      <h2>Task 1: Portfolio Manager</h2>
      <AssetEditor onUpdate={handleUpdate} />
      <Portfolio assets={assets} />
      <div>
        <h3>Assets List:</h3>
        <ul>
          {assets.map((a, i) => (
            <li key={i}>
              {a.name} ({a.symbol}) — ${a.value} | Change: {a.change}%
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Task1;