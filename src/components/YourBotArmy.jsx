import React from "react";
import BotCard from "./BotCard";

function YourBotArmy({ army, releaseBot, dischargeBot }) {
  return (
    <div className="my-6">
      <h2 className="text-2xl font-semibold mb-4">Your Bot Army</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {army.map((bot) => (
          <BotCard
            key={bot.id}
            bot={bot}
            onClick={() => releaseBot(bot)}
            onDelete={() => dischargeBot(bot.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default YourBotArmy;
