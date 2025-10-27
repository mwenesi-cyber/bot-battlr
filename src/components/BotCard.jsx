import React from "react";

function BotCard({ bot, onClick, onDelete }) {
  return (
    <div
      className="bg-white shadow rounded-xl overflow-hidden cursor-pointer hover:scale-105 transition relative"
      onClick={onClick}
    >
      <img src={bot.avatar_url} alt={bot.name} className="w-full h-48 object-cover" />
      <div className="p-3">
        <h3 className="font-bold text-lg">{bot.name}</h3>
        <p className="text-sm italic">{bot.catchphrase}</p>
        <p className="mt-2 text-gray-700 text-sm">
          ❤️ {bot.health} | ⚔️ {bot.damage} | 🛡 {bot.armor}
        </p>
        <p className="text-blue-600 text-xs font-semibold mt-1">{bot.bot_class}</p>
      </div>
      {onDelete && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center"
        >
          ✕
        </button>
      )}
    </div>
  );
}

export default BotCard;
