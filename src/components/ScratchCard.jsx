import { useEffect, useRef, useState } from "react";
import RewardCard from "./RewardCard";

export default function ScratchCard() {
  const canvasRef = useRef(null);
  const rewardRef = useRef(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const rewardBox = rewardRef.current;
    const ctx = canvas.getContext("2d");

    setTimeout(() => {
      const rect = rewardBox.getBoundingClientRect();
      const parentRect = rewardBox.parentElement.getBoundingClientRect();

      canvas.width = rect.width;
      canvas.height = rect.height;

      canvas.style.left = `${rect.left - parentRect.left}px`;
      canvas.style.top = `${rect.top - parentRect.top}px`;

      ctx.fillStyle = "#c4c4c4";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.globalCompositeOperation = "destination-out";

      let drawing = false;

      const scratch = (x, y) => {
        ctx.beginPath();
        ctx.arc(x, y, 28, 0, Math.PI * 2);
        ctx.fill();
      };

      const checkReveal = () => {
        const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let cleared = 0;

        for (let i = 3; i < pixels.length; i += 4) {
          if (pixels[i] === 0) cleared++;
        }

        const percent = (cleared / (pixels.length / 4)) * 100;
        if (percent > 65) setRevealed(true);
      };

      canvas.addEventListener("mousedown", (e) => {
        drawing = true;
        scratch(e.offsetX, e.offsetY);
        checkReveal();
      });

      canvas.addEventListener("mousemove", (e) => {
        if (drawing) {
          scratch(e.offsetX, e.offsetY);
          checkReveal();
        }
      });

      canvas.addEventListener("mouseup", () => (drawing = false));
      canvas.addEventListener("touchstart", (e) => {
        drawing = true;
        const t = e.touches[0];
        const rect = canvas.getBoundingClientRect();
        scratch(t.clientX - rect.left, t.clientY - rect.top);
        checkReveal();
      });

      canvas.addEventListener("touchmove", (e) => {
        if (!drawing) return;
        const t = e.touches[0];
        const rect = canvas.getBoundingClientRect();
        scratch(t.clientX - rect.left, t.clientY - rect.top);
        checkReveal();
      });

      canvas.addEventListener("touchend", () => (drawing = false));
    }, 100);

  }, []);

  return (
    <div className="relative w-[300px] mx-auto">
      <img src="/phone.png" className="w-full" />

      <div
        ref={rewardRef}
        className="absolute top-[22%] left-1/2 -translate-x-1/2"
      >
        <RewardCard />
      </div>

      {!revealed && (
        <canvas
          ref={canvasRef}
          className="absolute z-20 pointer-events-auto"
          style={{ position: "absolute" }}
        ></canvas>
      )}
    </div>
  );
}
