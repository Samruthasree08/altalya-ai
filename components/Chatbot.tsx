"use client";
import { useState } from "react";

export default function Chatbot() {
  const [input, setInput] = useState("");
  const [res, setRes] = useState("");

  const handle = () => {
    if (input.includes("course")) setRes("We offer AI & Full Stack courses 🚀");
    else setRes("Ask about courses or Altalya!");
  };

  return (
    <div className="fixed bottom-5 right-5 bg-black p-4 w-72 rounded-xl">
      <input
        className="w-full p-2 bg-gray-800"
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={handle} className="mt-2 bg-purple-600 w-full p-2">
        Send
      </button>
      <p className="mt-2 text-gray-400">{res}</p>
    </div>
  );
}