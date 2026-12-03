// Menampilkan satu kartu layanan berdasarkan data yang diterima dari induknya.
export default function ServiceCard({ title, description, icon }) {
  // Article membuat isi kartu layanan menjadi satu unit konten.
  return (
    <article className="service-card">
      {/* Ikon bersifat dekoratif sehingga disembunyikan dari pembaca layar. */}
      <div className="service-icon" aria-hidden="true">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      <a className="text-link" href="#kontak" aria-label={`Diskusikan layanan ${title}`}>
        Diskusikan layanan <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}
