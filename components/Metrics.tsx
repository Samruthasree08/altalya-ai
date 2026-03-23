"use client";

import { useEffect, useState } from "react";

function Counter({ target }: { target: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const interval = setInterval(() => {
      start += Math.ceil(target / 50);
      if (start >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(start);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [target]);

  return <div className="text-3xl text-purple-400">{count}+</div>;
}

export default function Metrics() {
  return (
    <section className="py-20 text-center">
      <div className="flex justify-center gap-10">
        <div>29% Growth</div>
        <div>10+ Projects</div>
        <div>Founded 2022</div>
      </div>
    </section>
  );
}