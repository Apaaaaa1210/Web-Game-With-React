import "./News.css";

export default function News() {
  return (
    <div className="news-container">
      <h2>Berita Terbaru</h2>
      <div className="news-list">
        <div className="news-card">
          <h3>Update Game Versi 1.5</h3>
          <p>
            Kini hadir 3 karakter baru dan mode battle royale! Coba sekarang dan
            rasakan keseruan barunya.
          </p>
          <span className="date">20 Oktober 2025</span>
        </div>

        <div className="news-card">
          <h3>Event Halloween Spesial 🎃</h3>
          <p>
            Dapatkan skin eksklusif dan item langka selama event berlangsung
            mulai 25 Oktober!
          </p>
          <span className="date">18 Oktober 2025</span>
        </div>

        <div className="news-card">
          <h3>Maintenance Server Mingguan</h3>
          <p>
            Server akan offline pada 23 Oktober pukul 01:00–03:00 WIB untuk
            pembaruan rutin.
          </p>
          <span className="date">17 Oktober 2025</span>
        </div>
      </div>
    </div>
  );
}
