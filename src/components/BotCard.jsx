import React from "react";

function BotCard({ bot, onClick, onDischarge, onSelect }) {
  const {
    id,
    name,
    health,
    damage,
    armor,
    bot_class,
    catchphrase,
    avatar_url,
    created_at,
    updated_at,
  } = bot;

  return (
    <div className="bot-card" onClick={onClick}>
      <button
        className="discharge-btn"
        onClick={(e) => {
          e.stopPropagation();
          onDischarge(bot);
        }}
      >
        ❌
      </button>
      <img src={avatar_url} alt={name} className="bot-img" />
      <h3>{name}</h3>
      <p>{catchphrase}</p>
      <p>
        <strong>Class:</strong> {bot_class}
      </p>
      <p>
        ❤️ {health} | ⚔️ {damage} | 🛡 {armor}
      </p>
      <small>ID: {id}</small>
      <br />
      <small>Created: {new Date(created_at).toLocaleString()}</small>
      <br />
      <small>Updated: {new Date(updated_at).toLocaleString()}</small>

      {onSelect && (
        <button
          className="view-btn"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(bot);
          }}
        >
          View Details
        </button>
      )}
    </div>
  );
}

export default BotCard;
