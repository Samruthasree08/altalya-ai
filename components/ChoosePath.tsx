"use client";
import { useState } from "react";

export default function ChoosePath() {
  const [selected, setSelected] = useState("");

  const paths = ["Beginner", "Developer", "Entrepreneur"];

  return (
    <section className="py-20 text-center">
      <h2 className="text-3xl mb-10">Choose Your Path</h2>

      <div className="flex gap-6 justify-center">
        {paths.map((p) => (
          <div
            key={p}
            onClick={() => setSelected(p)}
            className={`glass p-6 cursor-pointer ${
              selected === p ? "border-2 border-cyan-400" : ""
            }`}
          >
            {p}
          </div>
        ))}
      </div>

      {selected && <p className="mt-6">You selected: {selected}</p>}
    </section>
  );
}