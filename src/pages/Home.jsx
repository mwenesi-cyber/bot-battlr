import React, { useState, useEffect } from "react";
import BotCollection from "../components/BotCollection";
import YourBotArmy from "../components/YourBotArmy";
import SortBar from "../components/SortBar";

function Home() {
  const [bots, setBots] = useState([]);
  const [army, setArmy] = useState([]);
  const [sortType, setSortType] = useState("");
  const [filterClass, setFilterClass] = useState("");

  useEffect(() => {
    fetch("https://json-server-vercel-qjxw.vercel.app/")
      .then((res) => res.json())
      .then(setBots)
      .catch(console.error);
  }, []);

  const enlistBot = (bot) => {
    if (!army.find((b) => b.id === bot.id)) {
      setArmy([...army, bot]);
    }
  };

  const releaseBot = (bot) => {
    setArmy(army.filter((b) => b.id !== bot.id));
  };

  const dischargeBot = (id) => {
    fetch(`http://localhost:8001/bots/${id}`, { method: "DELETE" });
    setArmy(army.filter((b) => b.id !== id));
    setBots(bots.filter((b) => b.id !== id));
  };

  const sortedBots = [...bots].sort((a, b) => {
    if (sortType === "health") return b.health - a.health;
    if (sortType === "damage") return b.damage - a.damage;
    if (sortType === "armor") return b.armor - a.armor;
    return 0;
  });

  const filteredBots = filterClass
    ? sortedBots.filter((b) => b.bot_class === filterClass)
    : sortedBots;

  return (
    <div className="p-6">
      <SortBar setSortType={setSortType} setFilterClass={setFilterClass} />
      <YourBotArmy army={army} releaseBot={releaseBot} dischargeBot={dischargeBot} />
      <BotCollection bots={filteredBots} enlistBot={enlistBot} />
    </div>
  );
}

export default Home;
