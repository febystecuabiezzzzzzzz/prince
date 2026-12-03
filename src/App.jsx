// Mengimpor stylesheet halaman dan komponen-komponen utama aplikasi.
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import ContactForm from './components/ContactForm';
import Team from './components/Team';
import Footer from './components/Footer';

// Menyusun semua bagian halaman TechNova dalam urutan tampilnya.
export default function App() {
  return (
    <>
      {/* Navigasi ditempatkan di luar main agar tetap menjadi header halaman. */}
      <Navbar />
      <main>
        {/* Bagian pembuka dan ringkasan penawaran perusahaan. */}
        <Hero />
        {/* Daftar layanan dan profil tim. */}
        <ServicesSection />
        <Team />
        {/* Formulir kontak menjadi bagian terakhir dari konten utama. */}
        <ContactForm />
      </main>
      {/* Footer berada setelah konten utama. */}
      <Footer />
    </>
  );
}