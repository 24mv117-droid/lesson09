import "./style.css";

// ============================================================
// ここを自分の情報に書き換えてください
// ============================================================

const oshi = {
  name: "シカノシンプ",
  catchcopy: "馬鹿馬鹿しくて笑えるコント師。",
  description:
    "シカノシンプは、吉本興業（大阪本社）所属のお笑いコンビ。2022年結成。NSC大阪校43期生。主にコント師。よしもと漫才劇場を中心に活動している。第15回ytv漫才新人賞 決定戦準優勝。",
  imageUrl:
    "https://profile.yoshimoto.co.jp/assets/data/profile/9912/7a28293623a16ab1b67f7abcb523a2e6b86a276f.jpg",
  genre: "芸人",
  since: "2022",
};

type Point = {
  label: string;
  text: string;
};

const points: Point[] = [
  {
    label: "演技力",
    text: "二人とも演技力が高く、どのような役でもこなせるため、どのネタを見ても違和感なくコントの世界観に入り込むことができる。",
  },
  {
    label: "ラジオ",
    text: "ラジオで垣間見える二人の仲の良さが魅力。兄弟のようなテンポの良い掛け合いが面白い。",
  },
  {
    label: "二刀流",
    text: "主にコントをやっているが、実は漫才も面白い。コント師ならではの漫才が見れるのが特徴。",
  },
];

type Item = {
  title: string;
  year: string;
  note: string;
};

const picks: Item[] = [
  {
    title: "悩み",
    year: "2026",
    note: "ボケの北川の顔芸で笑ってしまうネタ。",
  },
  {
    title: "合唱部",
    year: "2023",
    note: "シカノシンプといえばこのコント。",
  },
  {
    title: "ファストフード店",
    year: "2025",
    note: "コント師ならではの漫才ネタ。",
  },
  {
    title: "弁当の名前会議",
    year: "2025",
    note: "下ネタ連発でくだらなくて笑えるネタ。",
  },
];

// ============================================================
// コンポーネント（基本的に変更不要）
// ============================================================

function Hero() {
  return (
    <section className="hero">
      {oshi.imageUrl && (
        <div className="hero-image-wrap">
          <img className="hero-image" src={oshi.imageUrl} alt={oshi.name} />
          <div className="hero-image-overlay" />
        </div>
      )}
      <div className="hero-content">
        <p className="hero-genre">
          {oshi.genre} · since {oshi.since}
        </p>
        <h1 className="hero-name">{oshi.name}</h1>
        <p className="hero-catchcopy">{oshi.catchcopy}</p>
      </div>
    </section>
  );
}

function Description() {
  return (
    <section className="section">
      <h2 className="section-title">About</h2>
      <p className="description-text">{oshi.description}</p>
    </section>
  );
}

function Points() {
  return (
    <section className="section">
      <h2 className="section-title">推しポイント</h2>
      <div className="points-list">
        {points.map((p) => (
          <div key={p.label} className="point-item">
            <span className="point-label">{p.label}</span>
            <p className="point-text">{p.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Picks() {
  return (
    <section className="section">
      <h2 className="section-title">My Picks</h2>
      <div className="picks-grid">
        {picks.map((item, i) => (
          <div key={i} className="pick-card">
            <span className="pick-number">0{i + 1}</span>
            <h3 className="pick-title">{item.title}</h3>
            <p className="pick-year">{item.year}</p>
            <p className="pick-note">{item.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function App() {
  return (
    <div className="page">
      <Hero />
      <main className="container">
        <Description />
        <Points />
        <Picks />
      </main>
      <footer className="footer">
        <p>My Favorite · {oshi.name}</p>
      </footer>
    </div>
  );
}

export default App;
