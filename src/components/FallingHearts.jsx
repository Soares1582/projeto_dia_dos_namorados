import { useEffect } from "react";

export default function FallingHearts() {
  useEffect(() => {
    const interval = setInterval(() => {
      const heart = document.createElement("div");

      heart.innerHTML = "💖";
      heart.style.position = "fixed";
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.top = "-20px";
      heart.style.fontSize = "18px";
      heart.style.zIndex = 9999;
      heart.style.animation = "fall 6s linear";

      document.body.appendChild(heart);

      setTimeout(() => heart.remove(), 6000);
    }, 300);

    return () => clearInterval(interval);
  }, []);

  return null;
}