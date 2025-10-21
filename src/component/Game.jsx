import "./Game.css";
export default function Game() {
  const games = [
    {
      id: 1,
      name: "Game 1",
      desc: "Deskripsi game 1",
      img: "/image/game1.jpg",
      category: "sport",
    },
    {
      id: 2,
      name: "Game 2",
      desc: "Deskripsi game 2",
      img: "/image/game2.jpeg",
      category: "sport",
    },
    {
      id: 3,
      name: "Game 3",
      desc: "Deskripsi game 3",
      img: "/image/game3.jpeg",
      category: "sport",
    },
    {
      id: 4,
      name: "Game 4",
      desc: "Deskripsi game 4",
      img: "/image/game4.jpeg",
      category: "sport",
    },
    {
      id: 5,
      name: "Game 5",
      desc: "Deskripsi game 5",
      img: "/image/game5.jpg",
      category: "sport",
    },
    {
      id: 6,
      name: "Game 6",
      desc: "Deskripsi game 6",
      img: "/image/game6.jpg",
      category: "sport",
    },
    {
      id: 6,
      name: "Game 6",
      desc: "Deskripsi game 6",
      img: "/image/game6.jpg",
      category: "sport",
    },
    {
      id: 6,
      name: "Game 6",
      desc: "Deskripsi game 6",
      img: "/image/game6.jpg",
      category: "rpg",
    },
    {
      id: 6,
      name: "Game 6",
      desc: "Deskripsi game 6",
      img: "/image/game6.jpg",
      category: "rpg",
    },
    {
      id: 6,
      name: "Game 6",
      desc: "Deskripsi game 6",
      img: "/image/game6.jpg",
      category: "rpg",
    },
    {
      id: 6,
      name: "Game 6",
      desc: "Deskripsi game 6",
      img: "/image/game6.jpg",
      category: "rpg",
    },
    {
      id: 6,
      name: "Game 6",
      desc: "Deskripsi game 6",
      img: "/image/game6.jpg",
      category: "rpg",
    },
    {
      id: 6,
      name: "Game 6",
      desc: "Deskripsi game 6",
      img: "/image/game6.jpg",
      category: "rpg",
    },
    {
      id: 6,
      name: "Game 6",
      desc: "Deskripsi game 6",
      img: "/image/game6.jpg",
      category: "rpg",
    },
    {
      id: 6,
      name: "Game 6",
      desc: "Deskripsi game 6",
      img: "/image/game6.jpg",
      category: "simulasi",
    },
  ];

  const categories = [...new Set(games.map((g) => g.category))];

  return (
    <div className="yo">
      <div className="gatahu">
        <h2>Game List</h2>
      </div>

      {categories.map((cat) => (
        <div key={cat} className="ko">
          <h3>{cat.toUpperCase()} Games</h3>
          <div className="gameList">
            {games
              .filter((game) => game.category === cat)
              .map((game) => (
                <section key={game.id} className="sport">
                  <img src={game.img} alt={game.name} className="img" />
                  <h4 className="game-name">{game.name}</h4>
                  <p className="game-desc">{game.desc}</p>
                </section>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}
