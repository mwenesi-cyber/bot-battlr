import React from "react";
import BotCard from "./BotCard";

function BotCollection({ bots, onSelect, onEnlist, onDischarge }) {
  return (
    <div>
      <h2>Available Bots</h2>
      <div className="bot-grid">
        {bots.map((bot) => (
          <BotCard
            key={bot.id}
            bot={bot}
            onClick={() => onEnlist(bot)}
            onDischarge={onDischarge}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  );
}

export default BotCollection;
