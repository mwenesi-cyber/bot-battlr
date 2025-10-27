import React from "react";
import BotCard from "./BotCard";

function BotCollection({ bots, enlistBot }) {
  return (
    <div>
      <h2 className="text-2xl font-semibold my-4">Bot Collection</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {bots.map((bot) => (
          <BotCard key={bot.id} bot={bot} onClick={() => enlistBot(bot)} />
        ))}
      </div>
    </div>
  );
}

export default BotCollection;
