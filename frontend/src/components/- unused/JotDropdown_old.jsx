import { useState } from 'react';

const options = [
  { id: 1, label: 'Option One', value: 'one' },
  { id: 2, label: 'Option Two', value: 'two' },
  { id: 3, label: 'Option Three', value: 'three' },
];

// 1. Grab all images in src/images eagerly
const imageModules = import.meta.glob('/images/*.{png,jpg,jpeg,svg,webp}', {
  eager: true,
  import: 'default',
});

// 2. Convert the object into a clean array of { name, url }
const imageList = Object.entries(imageModules).map(([path, url]) => {
  const filename = path.split('/').pop(); // e.g., "logo.png"
  return { filename, url };
});

export default function JotDropdown_old(imageName, setImageName) {
  const [selected, setSelected] = useState('');

  return (
    <select value={selected} onChange={(e) => setSelected(e.target.value)}>
      <option value="" disabled>
        -- Select an option --
      </option>
      {imageList.map((opt) => (
        <option key={opt.id} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}
