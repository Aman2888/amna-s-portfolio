export default function Badge() {
  return (
    <div className="badge" aria-hidden>
      <svg viewBox="0 0 200 200" className="spin">
        <defs><path id="circ" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
        <text className="font-d" fontSize="19" fontWeight="800" fill="currentColor">
          <textPath href="#circ" textLength="486" lengthAdjust="spacing">AVAILABLE FOR WORK ✦ OPEN TO OFFERS ✦ </textPath>
        </text>
      </svg>
      <span className="text-3xl">✦</span>
    </div>
  );
}
