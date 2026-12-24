import { Helmet } from "react-helmet-async";
import { useParams } from "react-router-dom";

import { formatNamaWilayah } from "../../utils/formatNamaWilayah";

import AlumniKedokteranLps from "../../Components/AlumniKedokteranLps/AlumniKedokteranLps";
import AlumniPtnLps from "../../Components/AlumniPTNLPS/AlumniPTNLPS";
import BenefitScLps from "../../Components/BenefitScLPS/BenefitScLPS";
import BottomCtaLps from "../../Components/BottomCtaLps/BottomCtaLps";
import FaqScLps from "../../Components/FaqScLps/FaqScLps";
import FasilitasScLps from "../../Components/FasilitasScLps/FasilitasScLps";
import JadwalKegiatanScLps from "../../Components/JadwalKegiatanScLps/JadwalKegiatanScLps";
import JumbotronLps from "../../Components/Jumbotron/Jumbotron";
import KegiatanScLps from "../../Components/KegiatanScLps/KegiatanScLps";
import KerjasamaHotel from "../../Components/KerjaSamaHotel/KerjaSamaHotel";
import ListAlumni from "../../Components/ListAlumni/ListAlumni";
import LulusanLps from "../../Components/LulusanLPS/LulusanLPS";
import PaketBelajarSnbtNew from "../../Components/PaketBelajarSnbt/PaketBelajarSnbtNew";
import PaketSupercampLps from "../../Components/PaketSupercamp/PaketSupercampLps";
import SlideCtaLps from "../../Components/SlideCtaLps/SlideCtaLps";
import TargetBelajarLps from "../../Components/TargetBelajarLps/TargetBelajarLps";
import TestimoniLps from "../../Components/TestimoniLps/TestimoniLps";
import TestimoniLps2 from "../../Components/TestimoniLps2/TestimoniLps2";
import TutorLpsSc from "../../Components/TutorLpsSc/TutorLpsSc";
import VenueScLps from "../../Components/VenueScLps/VenueScLps";
import VideoScLps from "../../Components/VideoScLps/VideoScLps";
import WaktuPelaksanaanSc from "../../Components/WaktuPelaksanaanSc/WaktuPelaksanaanSc";
import { jsonLdString } from "../../helper/security/jsonLd";

const DOMAIN = "https://bimbelsupercamp.com";

const HalamanKelLps = () => {
  // =========================================
  // AMBIL PARAMETER URL
  // =========================================
  const { kelSlug } = useParams();

  // =========================================
  // FORMAT NAMA KELURAHAN DARI SLUG
  // =========================================
  const namaKelurahan = formatNamaWilayah(kelSlug);

  // =========================================
  // SLUG UNTUK CANONICAL
  // =========================================
  const slugKelurahan = String(kelSlug || "")
    .trim()
    .toLowerCase();

  const canonicalUrl = `${DOMAIN}/bimbingan-privat-supercamp-utbk-snbt/${encodeURIComponent(slugKelurahan)}`;

  // =========================================
  // SEO METADATA
  // =========================================
  const pageTitle = `Bimbel UTBK SNBT ${namaKelurahan} | Les Privat & Supercamp`;

  const pageDescription = `Persiapan UTBK SNBT di ${namaKelurahan} bersama Bimbel Supercamp. Program les privat dan karantina intensif untuk masuk PTN favorit serta Kedokteran.`;

  // =========================================
  // STRUCTURED DATA
  // =========================================
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: pageTitle,
    description: pageDescription,
    url: canonicalUrl,
    inLanguage: "id-ID",
    isPartOf: {
      "@type": "WebSite",
      name: "Bimbel Supercamp",
      url: `${DOMAIN}/`,
    },
  };

  return (
    <>
      {/* ===================================== */}
      {/* SEO METADATA */}
      {/* ===================================== */}
      <Helmet>
        <title>{pageTitle}</title>

        <meta name="description" content={pageDescription} />

        <meta
          name="keywords"
          content={`bimbel utbk snbt ${namaKelurahan}, les privat ${namaKelurahan}, bimbel masuk ptn ${namaKelurahan}, supercamp ${namaKelurahan}, bimbel kedokteran ${namaKelurahan}`}
        />

        <link rel="canonical" href={canonicalUrl} />

        <meta name="robots" content="index, follow" />

        {/* OPEN GRAPH */}
        <meta property="og:type" content="website" />

        <meta property="og:title" content={pageTitle} />

        <meta property="og:description" content={pageDescription} />

        <meta property="og:url" content={canonicalUrl} />

        <meta property="og:image" content={`${DOMAIN}/images/banner.webp`} />

        <meta property="og:locale" content="id_ID" />

        {/* TWITTER CARD */}
        <meta name="twitter:card" content="summary_large_image" />

        <meta name="twitter:title" content={pageTitle} />

        <meta name="twitter:description" content={pageDescription} />

        <meta name="twitter:image" content={`${DOMAIN}/images/banner.webp`} />

        {/* JSON-LD */}
        <script type="application/ld+json">
          {jsonLdString(structuredData)}
        </script>
      </Helmet>

      {/* ===================================== */}
      {/* JUMBOTRON */}
      {/* ===================================== */}
      <JumbotronLps />

      {/* ===================================== */}
      {/* SEO CONTENT */}
      {/* ===================================== */}
      <div className="parent-text-seo-lps">
        <h1 className="text-seo-lps">
          Bimbel Les Privat & Supercamp UTBK SNBT di{" "}
          <span className="highlight-city">{namaKelurahan}</span>
        </h1>

        <p className="desk-seo-lps">
          Bimbel LPS adalah solusi bagi Anda yang membutuhkan layanan intensif
          privat untuk persiapan UTBK SNBT dan program karantina masuk PTN serta
          Kedokteran. Kami hadir untuk mendampingi siswa dalam mempersiapkan
          seleksi masuk perguruan tinggi impian.
          <br />
          <br />
          Melalui program belajar terarah, latihan soal, dan pendampingan tutor
          berpengalaman, Bimbel Supercamp membantu siswa meningkatkan kesiapan
          menghadapi UTBK SNBT maupun seleksi mandiri perguruan tinggi.
          <br />
          <br />
          Setiap siswa memiliki kebutuhan belajar yang berbeda. Karena itu, kami
          menyediakan pilihan program pembelajaran intensif yang dapat
          disesuaikan dengan target jurusan dan perguruan tinggi.
          <br />
          <br />
          <strong>
            Bersama Bimbel Supercamp, persiapkan langkah menuju PTN impian mulai
            dari {namaKelurahan}.
          </strong>
        </p>
      </div>

      {/* ===================================== */}
      {/* KOMPONEN HALAMAN */}
      {/* ===================================== */}
      <LulusanLps />
      <AlumniKedokteranLps />
      <AlumniPtnLps />
      <BenefitScLps />
      <KerjasamaHotel />
      <TargetBelajarLps />
      <FasilitasScLps />
      <PaketSupercampLps />
      <PaketBelajarSnbtNew />
      <WaktuPelaksanaanSc />
      <VenueScLps />
      <JadwalKegiatanScLps />
      <SlideCtaLps />
      <KegiatanScLps />
      <VideoScLps />
      <TutorLpsSc />
      <TestimoniLps />
      <TestimoniLps2 />
      <ListAlumni />
      <FaqScLps />
      <BottomCtaLps />
    </>
  );
};

export default HalamanKelLps;
