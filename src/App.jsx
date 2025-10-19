import React, { useEffect, useState } from "react";
import BotCollection from "./components/BotCollection";
import YourBotArmy from "./components/YourBotArmy";
import BotSpecs from "./components/BotSpecs";
import "./App.css";

const API = "http://localhost:8001/bots";

function App() {
  const [bots, setBots] = useState([]);
  const [army, setArmy] = useState([]);
  const [selectedBot, setSelectedBot] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(API)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch bots");
        return res.json();
      })
      .then((data) => {
        setBots(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const enlistBot = (bot) => {
    if (army.find((b) => b.id === bot.id)) return;
    setArmy([...army, bot]);
  };

  const releaseBot = (bot) => {
    setArmy(army.filter((b) => b.id !== bot.id));
  };

  const dischargeBot = async (bot) => {
    try {
      await fetch(`${API}/${bot.id}`, { method: "DELETE" });
      setBots(bots.filter((b) => b.id !== bot.id));
      setArmy(army.filter((b) => b.id !== bot.id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete bot.");
    }
  };

  if (loading) return <p>Loading bots...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="app">
      <h1>🤖 Bot Battlr</h1>
      <p>Build and manage your own bot army!</p>

      {selectedBot ? (
        <BotSpecs
          bot={selectedBot}
          onBack={() => setSelectedBot(null)}
          onEnlist={enlistBot}
          onDischarge={dischargeBot}
        />
      ) : (
        <>
          <YourBotArmy
            army={army}
            onRelease={releaseBot}
            onDischarge={dischargeBot}
          />
          <BotCollection
            bots={bots}
            onSelect={setSelectedBot}
            onEnlist={enlistBot}
            onDischarge={dischargeBot}
          />
        </>
      )}
    </div>
  );
}

export default App;
