import { useState } from "react";
import { Eye } from "lucide-react";

const badge =
  "https://hits.sh/mogsss.github.io/mogoljohnlee.svg?style=flat-square&label=Visits&color=91bcf5&labelColor=0b2345";

export default function VisitorCounter() {
  const [unavailable, setUnavailable] = useState(false);
  // Local development and preview builds must not inflate the public tally.
  if (window.location.hostname !== "mogsss.github.io") return null;

  return (
    <div
      className="visitor-counter"
      title="Total portfolio visits since the counter was added; repeat visits may count again."
    >
      <Eye size={16} strokeWidth={1.7} aria-hidden="true" />
      {unavailable ? (
        <span>Visits unavailable</span>
      ) : (
        <img
          src={badge}
          alt="Total portfolio visits"
          width="120"
          height="22"
          referrerPolicy="no-referrer"
          onError={() => setUnavailable(true)}
        />
      )}
    </div>
  );
}
