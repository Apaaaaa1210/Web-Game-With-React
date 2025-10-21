import "./pageHome.css";
import { useState } from "react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("all");

  const games = [
    {
      id: 1,
      name: "Game 1",
      desc: "Deskripsi game 1",
      img: "/image/game1.jpg",
      category: "action",
    },
    {
      id: 2,
      name: "Game 2",
      desc: "Deskripsi game 2",
      img: "/image/game2.jpeg",
      category: "rpg",
    },
    {
      id: 3,
      name: "Game 3",
      desc: "Deskripsi game 3",
      img: "/image/game3.jpeg",
      category: "rpg",
    },
    {
      id: 4,
      name: "Game 4",
      desc: "Deskripsi game 4",
      img: "/image/game4.jpeg",
      category: "action",
    },
    {
      id: 5,
      name: "Game 5",
      desc: "Deskripsi game 5",
      img: "/image/game5.jpg",
      category: "sport",
    },
  ];

  const slides = [
    { img: "/image/game1.jpg", name: "Game 1", price: "200.000" },
    { img: "/image/game2.jpeg", name: "Game 2", price: "240.000" },
  ];

  const [index, setIndex] = useState(0);

  const filteredGames =
    activeTab === "all" ? games : games.filter((g) => g.category === activeTab);

  const moveNext = () => {
    setIndex((prev) => (prev + 1) % slides.length);
  };

  const moveBack = () => {
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="home">
      <div className="banner">
        <section className="game-ban">
          <img src={slides[index].img} alt={slides[index].img} />
          <div className="game-info">
            <h3>{slides[index].name}</h3>
            <p>{slides[index].price}</p>
          </div>
        </section>
        <div className="banner-btns">
          <button className="next" onClick={moveNext}>
            ❯
          </button>
          <button className="Back" onClick={moveBack}>
            ❮
          </button>
        </div>
      </div>

      <h1 className="home-title">Welcome to Game Station 🚀</h1>
      <p className="home-desc">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae, quis
        commodi. Magnam dolor, quibusdam quae libero explicabo eligendi sunt
        doloribus eveniet alias modi cumque rem aliquam hic est aliquid
        assumenda.
      </p>

      <div className="search">
        <input
          type="search"
          placeholder="🔍 Pencarian..."
          className="search-input"
        />
      </div>

      <div className="katagori">
        <button
          className={activeTab === "all" ? "tab active" : "tab"}
          onClick={() => setActiveTab("all")}
        >
          Semua
        </button>
        <button
          className={activeTab === "action" ? "tab active" : "tab"}
          onClick={() => setActiveTab("action")}
        >
          Action
        </button>
        <button
          className={activeTab === "rpg" ? "tab active" : "tab"}
          onClick={() => setActiveTab("rpg")}
        >
          RPG
        </button>
        <button
          className={activeTab === "sport" ? "tab active" : "tab"}
          onClick={() => setActiveTab("sport")}
        >
          Sport
        </button>
      </div>

      <div className="game">
        <h2 className="game-title">Game Tersedia</h2>
        <div className="game-list">
          {filteredGames.map((game) => (
            <section key={game.id} className="game-card">
              <img src={game.img} alt={game.name} className="game-img" />
              <h4 className="game-name">{game.name}</h4>
              <p className="game-desc">{game.desc}</p>
              <button className="game-btn">Play</button>
            </section>
          ))}
        </div>
      </div>
      <div className="stats-container">
        <div className="stat-box pengunjung">
          <span className="stat-label">Pengunjung</span>
          <h3>160 setiap bulan</h3>
        </div>

        <div className="stat-box langganan">
          <span className="stat-label">Langganan</span>
          <h3>20 pemain</h3>
        </div>

        <div className="stat-box game-tersedia">
          <span className="stat-label">Game Tersedia</span>
          <h3>34 game</h3>
        </div>
      </div>
    </div>
  );
}
