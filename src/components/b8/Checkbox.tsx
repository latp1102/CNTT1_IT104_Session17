import React, { useState } from 'react';

export default function Checkbox() {
  const [choi, setChoi] = useState(false);
  const [code, setCode] = useState(false);
  const [boi, setBoi] = useState(false);
  const [nhay, setNhay] = useState(false);

  const selected = [];
  if (choi){
    selected.push("Đi chơi");
  } 
  if (code){
    selected.push("Code");
  }
  if (boi){
    selected.push("Bơi lội");
  } 
  if (nhay){
    selected.push("Nhảy dây");
  }

  return (
    <div style={{ padding: "20px" }}>
      <p>Sở thích: {JSON.stringify(selected)}</p>
      <div>
        <input type="checkbox" checked={choi} onChange={() => setChoi(prev => prev ? false : true)} /> Đi chơi
      </div>
      <div>
        <input type="checkbox" checked={code} onChange={() => setCode(prev => prev ? false : true)} /> Code
      </div>
      <div>
        <input type="checkbox" checked={boi} onChange={() => setBoi(prev => prev ? false : true)} /> Bơi lội
      </div>
      <div>
        <input type="checkbox" checked={nhay} onChange={() => setNhay(prev => prev ? false : true)} /> Nhảy dây
      </div>
    </div>
  );
}
