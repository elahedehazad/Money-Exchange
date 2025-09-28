"use client";

import { useState } from "react";

export default function Home() {
  const [value, setValue] = useState<number | "">("");
  const [result, setResult] = useState<string>("");
  const [mode, setMode] = useState<"usd-to-tmn" | "tmn-to-usd">("usd-to-tmn");

  const conversionRate = 107205;

  const handleConvert = () => {
    if (value === "" || value < 1) {
      setResult("لطفاً یک عدد معتبر وارد کنید");
      return;
    }

    if (mode === "usd-to-tmn") {
      const tuman = value * conversionRate;
      setResult(`${value} USD = ${tuman.toLocaleString()} IRR`);
    } else {
      const usd = value / conversionRate;
      const decimals = conversionRate > 1000 ? 6 : 2;
      setResult(`${Number(value).toLocaleString()} IRR = ${usd.toFixed(decimals)} USD`);
    }
  };

  const toggleMode = () => {
    setMode((prev) => (prev === "usd-to-tmn" ? "tmn-to-usd" : "usd-to-tmn"));
    setResult("");
    setValue("");
  };

  return (
    <main>
      <div className="container">
        <div className="top-background">
          <h1 className="header">تبدیل ارز</h1>
          <div className="input-toggle">
            <input
              type="number"
              placeholder={mode === "usd-to-tmn" ? "USD" : "IRR"}
              className="value"
              value={value}
              min={1}
              onChange={(e) => {
                const raw = e.target.value;
                if (raw === "") {
                  setValue("");
                  return;
                }
                const num = Number(raw);
                if (!Number.isNaN(num) && num >= 1) {
                  setValue(num);
                }
              }}
            />
            <button onClick={toggleMode} className="toggle" title="تغییر جهت تبدیل">
              ⇆
            </button>
          </div>
        </div>

        <button onClick={handleConvert} className="exchange">
          تبدیل
        </button>

        <div className="bottom-background">
          <p className="result">
            {result ? result : mode === "usd-to-tmn" ? "USD → IRR" : "IRR → USD"}
          </p>
        </div>
      </div>
    </main>
  );
}
