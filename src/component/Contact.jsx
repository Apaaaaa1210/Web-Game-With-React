import "./Contact.css";

export default function Contact() {
  return (
    <div className="contact-container">
      <div className="contact-header">
        <h2>Hubungi Kami</h2>
        <p>
          Kami senang mendengar dari Anda! Jika ada pertanyaan, saran, atau
          kerja sama, silakan hubungi kami melalui informasi di bawah ini.
        </p>
      </div>

      <div className="contact-content">
        <div className="contact-info">
          <h3>Alamat</h3>
          <p>Jalan Merdeka No. 5, Jakarta</p>
        </div>

        <div className="contact-info">
          <h3>Email</h3>
          <p>info@perusahaan.com</p>
        </div>

        <div className="contact-info">
          <h3>Telepon</h3>
          <p>+62 812 3456 7890</p>
        </div>
      </div>

      <div className="contact-footer">
        <p>© 2025 Perusahaan Kita. Semua hak dilindungi.</p>
      </div>
    </div>
  );
}
