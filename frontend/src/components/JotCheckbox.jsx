import { useState } from "react";

function JotCheckbox({ isChecked, onCheckboxChange, label }) {
  return (
    <label className="flex items-center justify-center gap-2 cursor-pointer">
      <input
        type="checkbox"
        checked={isChecked}
        onChange={(e) => onCheckboxChange(e.target.checked)}
      />
      {label}
    </label>
  );
} export default JotCheckbox