import React from "react";

function SortBar({ setSortType, setFilterClass }) {
  return (
    <div className="flex flex-wrap gap-3 mb-6">
      <select
        onChange={(e) => setSortType(e.target.value)}
        className="p-2 border rounded-lg"
      >
        <option value="">Sort by...</option>
        <option value="health">Health</option>
        <option value="damage">Damage</option>
        <option value="armor">Armor</option>
      </select>

      <select
        onChange={(e) => setFilterClass(e.target.value)}
        className="p-2 border rounded-lg"
      >
        <option value="">Filter by class...</option>
        <option value="Support">Support</option>
        <option value="Medic">Medic</option>
        <option value="Assault">Assault</option>
        <option value="Defender">Defender</option>
        <option value="Captain">Captain</option>
        <option value="Witch">Witch</option>
      </select>
    </div>
  );
}

export default SortBar;
