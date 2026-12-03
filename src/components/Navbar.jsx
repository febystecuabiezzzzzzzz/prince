import { useState } from 'react';

// Menampilkan navigasi utama dengan menu yang dapat dibuka pada layar kecil.
export default function Navbar() {
  // Menyimpan status buka/tutup menu navigasi seluler.
  const [menuOpen, setMenuOpen] = useState(false);

  // Menutup menu setelah pengguna memilih tautan navigasi.
  const closeMenu = () => setMenuOpen(false);

  // Header berisi identitas merek, tombol menu, dan tautan antarbagian.
  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Navigasi utama">
        {/* Logo mengarahkan pengguna kembali ke bagian beranda. */}
        <a className="brand" href="#beranda" onClick={closeMenu} aria-label="TechNova, beranda">
          <span className="brand-mark" aria-hidden="true">T</span>
          <span>Tech<span className="brand-accent">Nova</span></span>
        </a>
        {/* Tombol ini hanya ditampilkan pada ukuran layar ponsel. */}
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
        {/* Kelas is-open mengendalikan tampilan menu melalui CSS responsif. */}
        <ul id="main-navigation" className={`nav-list${menuOpen ? ' is-open' : ''}`}>
          {/* Setiap tautan menuju bagian halaman dan menutup menu seluler. */}
          <li><a className="nav-link" href="#beranda" onClick={closeMenu}>Beranda</a></li>
          <li><a className="nav-link" href="#layanan" onClick={closeMenu}>Layanan</a></li>
          <li><a className="nav-link" href="#tim" onClick={closeMenu}>Tim Kami</a></li>
          <li><a className="nav-cta" href="#kontak" onClick={closeMenu}>Hubungi Kami <span aria-hidden="true">↗</span></a></li>
        </ul>
      </nav>
    </header>
  );
}
