import { Sun } from "lucide-react";
import UnitsDropdown from "./UnitsDropdown.jsx";

export default function Navbar({ units, setUnit, applyPreset, activePreset }) {
  return (
    <div className="flex items-center justify-between mb-14">
      <div className="flex items-center gap-2.5">
        <span
          className="flex items-center justify-center w-9 h-9 rounded-full"
          style={{ background: "linear-gradient(135deg,#FFB454,#FF7A45)" }}
        >
          <Sun className="w-5 h-5 text-white" strokeWidth={2.5} />
        </span>
        <span className="font-display font-bold text-xl text-white">
          Weather Now
        </span>
      </div>

      <UnitsDropdown
        units={units}
        setUnit={setUnit}
        applyPreset={applyPreset}
        activePreset={activePreset}
      />
    </div>
  );
}
