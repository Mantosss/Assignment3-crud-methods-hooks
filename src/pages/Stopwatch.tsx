import { useRef, useState } from "react";

const Stopwatch = () => {
  const timerRef = useRef<number | null>(null);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  const start = () => {
    if (timerRef.current) return;
    setRunning(true);
    timerRef.current = window.setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
  };

  const pause = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
      setRunning(false);
    }
  };

  const reset = () => {
    pause();
    setSeconds(0);
  };

  const formatTime = () => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, "0")}:${m
      .toString()
      .padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div className="p-6 text-center bg-black h-screen text-white">
      <h2 className="text-2xl font-bold mb-4">Stopwatch</h2>
      <p className="text-3xl mb-6">{formatTime()}</p>

      <div className="space-x-4">
        <button onClick={start} className="btn" disabled={running}>
          Start
        </button>

        <button onClick={pause} className="btn" disabled={!running}>
          Pause
        </button>
        <button onClick={reset} className="btn">
          Reset
        </button>
      </div>
    </div>
  );
};

export default Stopwatch;
