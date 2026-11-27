import { useState } from "react";

function JotCheckbox() {
  const [isChecked, setIsChecked] = useState(true);

  return (
    <label className="flex items-center justify-center gap-2 cursor-pointer">
      <input
        type="checkbox"
        checked={isChecked}
        onChange={(e) => setIsChecked(e.target.checked)}
        className="checkbox"
      />
      <span>Use URL:</span>      
    </label>
  );
} export default JotCheckbox