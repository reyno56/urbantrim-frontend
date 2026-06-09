import logo from "../assets/logo.png"
import { useNavigate, useSearchParams } from "react-router-dom"
import { useEffect, useState } from "react"
import BottomNavbar from "../components/BottomNavbar"
import { FaCut, FaPumpSoap, FaAirFreshener, FaPalette } from "react-icons/fa"

const services = [
  {
    icon: <FaCut />,
    title: "Haircut",
    desc: "Potongan rambut modern sesuai style terbaikmu.",
    tag: "POPULER",
  },
  {
    icon: <FaPumpSoap />,
    title: "Hair Wash",
    desc: "Cuci rambut relaxing dengan sensasi premium.",
    tag: "RELAX",
  },
  {
    icon: <FaAirFreshener />,
    title: "Shave",
    desc: "Rapikan jenggot clean dan lebih maskulin.",
    tag: "CLEAN",
  },
  {
    icon: <FaPalette />,
    title: "Hair Color",
    desc: "Warna rambut stylish untuk tampil standout.",
    tag: "TREND",
  },
]

const stylists = [
  { name: "Raka", rating: "4.9", specialty: "Modern Cut", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80" },
  { name: "Dimas", rating: "4.8", specialty: "Hair Color", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80" },
  { name: "Bayu", rating: "4.9", specialty: "Classic Shave", image: "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=400&q=80" },
  { name: "Fajar", rating: "4.7", specialty: "Texture Style", image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=400&q=80" },
]

const heroImages = [
  "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1200&q=80",
]

export default function Dashboard() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [currentImage, setCurrentImage] = useState(0)
  const [imgLoaded, setImgLoaded] = useState(false)

  const name = searchParams.get("name") || localStorage.getItem("user_name") || "Guest"
  const email = searchParams.get("email") || localStorage.getItem("user_email") || "-"

  useEffect(() => {
    const urlName = searchParams.get("name")
    const urlEmail = searchParams.get("email")
    if (urlName) localStorage.setItem("user_name", urlName)
    if (urlEmail) localStorage.setItem("user_email", urlEmail)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setImgLoaded(false)
      setCurrentImage((prev) => (prev === heroImages.length - 1 ? 0 : prev + 1))
    }, 3500)
    return () => clearInterval(interval)
  }, [])

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');

        :root {
          --gold: #C9A84C;
          --gold-light: #E8C97E;
          --gold-dim: rgba(201,168,76,0.12);
          --gold-glow: rgba(201,168,76,0.06);
          --ink: #080705;
          --surface: #0E0D0B;
          --surface2: #141310;
          --surface3: #1A1916;
          --border: rgba(201,168,76,0.15);
          --border-subtle: rgba(255,255,255,0.06);
          --text-muted: rgba(255,255,255,0.45);
          --text-dim: rgba(255,255,255,0.25);
          --serif: 'Cormorant Garamond', Georgia, serif;
          --sans: 'DM Sans', sans-serif;
          --nav-h: 76px;
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .db-root {
          min-height: 100vh;
          background: var(--ink);
          color: #fff;
          font-family: var(--sans);
          overflow-x: hidden;
          position: relative;
        }

        /* ── Ambient orbs ── */
        .db-orb {
          position: fixed;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(120px);
          z-index: 0;
        }
        .db-orb-1 { width: 600px; height: 600px; background: rgba(201,168,76,0.05); top: -200px; left: -150px; }
        .db-orb-2 { width: 400px; height: 400px; background: rgba(201,168,76,0.04); bottom: 100px; right: -100px; }

        /* ── Grain overlay ── */
        .db-grain {
          position: fixed; inset: 0; z-index: 1; pointer-events: none; opacity: 0.025;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
          background-size: 200px;
        }

        /* ── Navbar ── */
        .db-nav {
          position: sticky; top: 0; z-index: 100;
          height: var(--nav-h);
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 60px;
          background: rgba(8,7,5,0.85);
          backdrop-filter: blur(24px) saturate(180%);
          border-bottom: 0.5px solid var(--border);
        }
        .db-nav-logo {
          width: 52px; height: 52px; border-radius: 14px;
          object-fit: cover; cursor: pointer;
          border: 1px solid var(--border);
          transition: opacity 0.2s, transform 0.2s;
        }
        .db-nav-logo:hover { opacity: 0.8; transform: scale(0.97); }
        .db-nav-links { display: flex; gap: 36px; align-items: center; }
        .db-nav-link {
          font-family: var(--sans); font-size: 13px; font-weight: 400;
          letter-spacing: 0.08em; text-transform: uppercase;
          color: var(--text-muted); background: none; border: none;
          cursor: pointer; padding: 6px 0; position: relative;
          transition: color 0.2s;
        }
        .db-nav-link::after {
          content: ''; position: absolute; bottom: 0; left: 0;
          width: 0; height: 0.5px; background: var(--gold);
          transition: width 0.3s ease;
        }
        .db-nav-link:hover { color: #fff; }
        .db-nav-link:hover::after { width: 100%; }
        .db-nav-link.active { color: var(--gold); }
        .db-nav-link.active::after { width: 100%; }

        /* ── Page content ── */
        .db-content { position: relative; z-index: 2; padding: 0 60px 120px; }

        /* ── Hero greeting ── */
        .db-hero { padding: 72px 0 64px; display: flex; align-items: flex-end; justify-content: space-between; }
        .db-greeting-label {
          font-family: var(--sans); font-size: 11px; letter-spacing: 0.25em;
          text-transform: uppercase; color: var(--gold); margin-bottom: 16px;
          display: flex; align-items: center; gap: 10px;
        }
        .db-greeting-label::before {
          content: ''; display: block; width: 28px; height: 0.5px; background: var(--gold);
        }
        .db-greeting-name {
          font-family: var(--serif); font-size: clamp(52px, 7vw, 88px);
          font-weight: 300; line-height: 1; letter-spacing: -0.02em;
          color: #fff;
        }
        .db-greeting-name span { color: var(--gold); font-style: italic; }
        .db-greeting-sub {
          font-family: var(--sans); font-size: 16px; font-weight: 300;
          color: var(--text-muted); margin-top: 16px; letter-spacing: 0.01em;
        }
        .db-hero-badge {
          display: flex; flex-direction: column; align-items: flex-end; gap: 6px;
        }
        .db-date-chip {
          font-family: var(--sans); font-size: 11px; letter-spacing: 0.15em;
          text-transform: uppercase; color: var(--text-dim);
          border: 0.5px solid var(--border-subtle);
          padding: 8px 16px; border-radius: 100px;
        }

        /* ── Divider ── */
        .db-divider {
          width: 100%; height: 0.5px;
          background: linear-gradient(90deg, transparent, var(--border), transparent);
          margin-bottom: 80px;
        }

        /* ── Promo banner ── */
        .db-banner {
          position: relative; border-radius: 28px; overflow: hidden;
          border: 0.5px solid var(--border);
          background: var(--surface2);
          display: grid; grid-template-columns: 1fr 480px; gap: 0;
          min-height: 340px; margin-bottom: 100px;
        }
        .db-banner-left { padding: 56px 64px; display: flex; flex-direction: column; justify-content: center; position: relative; z-index: 2; }
        .db-banner-eyebrow {
          font-family: var(--sans); font-size: 10px; letter-spacing: 0.3em;
          text-transform: uppercase; color: var(--gold); margin-bottom: 20px;
          display: flex; align-items: center; gap: 12px;
        }
        .db-banner-eyebrow::after { content: ''; flex: 0 0 40px; height: 0.5px; background: var(--gold); }
        .db-banner-title {
          font-family: var(--serif); font-size: clamp(36px, 4vw, 54px);
          font-weight: 300; line-height: 1.1; color: #fff;
        }
        .db-banner-title em { color: var(--gold); font-style: italic; }
        .db-banner-body {
          font-family: var(--sans); font-size: 15px; font-weight: 300;
          color: var(--text-muted); margin-top: 20px; line-height: 1.8; max-width: 380px;
        }
        .db-banner-cta {
          margin-top: 36px; display: inline-flex; align-items: center; gap: 10px;
          font-family: var(--sans); font-size: 12px; font-weight: 500;
          letter-spacing: 0.15em; text-transform: uppercase;
          color: var(--ink); background: var(--gold);
          border: none; padding: 14px 28px; border-radius: 100px;
          cursor: pointer; transition: opacity 0.2s, transform 0.2s;
        }
        .db-banner-cta:hover { opacity: 0.88; transform: translateY(-1px); }
        .db-banner-right {
          position: relative; overflow: hidden;
        }
        .db-banner-right::before {
          content: ''; position: absolute; inset: 0; z-index: 1;
          background: linear-gradient(90deg, var(--surface2) 0%, transparent 30%);
        }
        .db-banner-img {
          width: 100%; height: 100%; object-fit: cover; display: block;
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .db-banner-img.fade-in { opacity: 1; transform: scale(1); }
        .db-banner-img.fade-out { opacity: 0; transform: scale(1.03); }
        .db-banner-dots {
          position: absolute; bottom: 24px; right: 32px; z-index: 3;
          display: flex; gap: 6px; align-items: center;
        }
        .db-dot {
          height: 5px; border-radius: 100px; background: rgba(255,255,255,0.3);
          transition: all 0.35s ease; cursor: pointer;
        }
        .db-dot.active { width: 24px; background: var(--gold); }
        .db-dot:not(.active) { width: 5px; }

        /* ── Section header ── */
        .db-section-header {
          display: flex; align-items: flex-end; justify-content: space-between;
          margin-bottom: 48px;
        }
        .db-section-label {
          font-family: var(--sans); font-size: 10px; letter-spacing: 0.3em;
          text-transform: uppercase; color: var(--gold); margin-bottom: 10px;
          display: flex; align-items: center; gap: 8px;
        }
        .db-section-label::before { content: ''; display: block; width: 20px; height: 0.5px; background: var(--gold); }
        .db-section-title {
          font-family: var(--serif); font-size: clamp(32px, 4vw, 44px);
          font-weight: 300; line-height: 1; color: #fff; letter-spacing: -0.01em;
        }
        .db-see-all {
          font-family: var(--sans); font-size: 11px; letter-spacing: 0.15em;
          text-transform: uppercase; color: var(--gold);
          background: none; border: 0.5px solid var(--border);
          padding: 10px 20px; border-radius: 100px; cursor: pointer;
          transition: background 0.2s, color 0.2s;
        }
        .db-see-all:hover { background: var(--gold-dim); color: var(--gold-light); }

        /* ── Service cards ── */
        .db-services-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 100px; }
        .db-service-card {
          background: var(--surface2); border: 0.5px solid var(--border-subtle);
          border-radius: 24px; padding: 36px 28px; cursor: pointer;
          transition: transform 0.3s ease, border-color 0.3s ease, background 0.3s ease;
          position: relative; overflow: hidden;
        }
        .db-service-card::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
          background: linear-gradient(90deg, transparent, var(--gold-light), transparent);
          opacity: 0; transition: opacity 0.3s;
        }
        .db-service-card:hover { transform: translateY(-6px); border-color: var(--border); background: var(--surface3); }
        .db-service-card:hover::before { opacity: 1; }
        .db-service-tag {
          font-family: var(--sans); font-size: 9px; letter-spacing: 0.25em;
          text-transform: uppercase; color: var(--gold);
          border: 0.5px solid var(--border); border-radius: 100px;
          padding: 4px 10px; display: inline-block; margin-bottom: 28px;
        }
        .db-service-icon {
          width: 52px; height: 52px; border-radius: 16px;
          background: var(--gold-dim); border: 0.5px solid var(--border);
          display: flex; align-items: center; justify-content: center;
          color: var(--gold); font-size: 20px; margin-bottom: 24px;
          transition: transform 0.3s, background 0.3s;
        }
        .db-service-card:hover .db-service-icon { transform: scale(1.08); background: rgba(201,168,76,0.18); }
        .db-service-title {
          font-family: var(--serif); font-size: 24px; font-weight: 500;
          color: #fff; margin-bottom: 10px; letter-spacing: -0.01em;
        }
        .db-service-desc { font-family: var(--sans); font-size: 13px; font-weight: 300; color: var(--text-muted); line-height: 1.7; }

        /* ── Stylist cards ── */
        .db-stylists-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 40px; }
        .db-stylist-card {
          background: var(--surface2); border: 0.5px solid var(--border-subtle);
          border-radius: 24px; overflow: hidden; cursor: pointer;
          transition: transform 0.3s ease, border-color 0.3s ease;
          position: relative;
        }
        .db-stylist-card:hover { transform: translateY(-6px); border-color: var(--border); }
        .db-stylist-img-wrap { position: relative; aspect-ratio: 3/2.8; overflow: hidden; }
        .db-stylist-img {
          width: 100%; height: 100%; object-fit: cover;
          transition: transform 0.5s ease;
          filter: grayscale(20%);
        }
        .db-stylist-card:hover .db-stylist-img { transform: scale(1.05); filter: grayscale(0%); }
        .db-stylist-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to top, rgba(8,7,5,0.9) 0%, rgba(8,7,5,0) 55%);
        }
        .db-stylist-rating {
          position: absolute; top: 14px; right: 14px;
          background: rgba(8,7,5,0.75); backdrop-filter: blur(8px);
          border: 0.5px solid var(--border); border-radius: 100px;
          padding: 5px 12px;
          font-family: var(--sans); font-size: 12px; font-weight: 500; color: var(--gold);
          display: flex; align-items: center; gap: 5px;
        }
        .db-stylist-info { padding: 20px 22px 24px; }
        .db-stylist-name {
          font-family: var(--serif); font-size: 22px; font-weight: 500; color: #fff;
        }
        .db-stylist-spec {
          font-family: var(--sans); font-size: 11px; letter-spacing: 0.1em;
          text-transform: uppercase; color: var(--text-dim); margin-top: 4px;
        }
        .db-stylist-bar {
          display: flex; align-items: center; gap: 8px; margin-top: 14px;
        }
        .db-stylist-line {
          flex: 1; height: 1px;
          background: linear-gradient(90deg, var(--gold), transparent);
          opacity: 0.35;
        }
        .db-stylist-num {
          font-family: var(--sans); font-size: 11px; color: var(--text-dim); font-weight: 300;
        }

        /* ── Footer strip ── */
        .db-footer-strip {
          width: 100%; height: 0.5px;
          background: linear-gradient(90deg, transparent, var(--border), transparent);
          margin-bottom: 40px;
        }
      `}</style>

      <div className="db-root">
        <div className="db-orb db-orb-1" />
        <div className="db-orb db-orb-2" />
        <div className="db-grain" />

        {/* ── Navbar ── */}
        <nav className="db-nav">
          <img
            src={logo}
            alt="UrbanTrim"
            className="db-nav-logo"
            onClick={() => navigate("/dashboard")}
          />
          <div className="db-nav-links">
            <button className="db-nav-link active" onClick={() => navigate("/dashboard")}>Beranda</button>
            <button className="db-nav-link" onClick={() => navigate("/services")}>Services</button>
            <button className="db-nav-link" onClick={() => navigate("/history")}>Riwayat</button>
            <button className="db-nav-link" onClick={() => navigate("/profile")}>Profil</button>
          </div>
        </nav>

        {/* ── Content ── */}
        <div className="db-content">

          {/* Hero greeting */}
          <div className="db-hero">
            <div>
              <div className="db-greeting-label">Selamat datang kembali</div>
              <h1 className="db-greeting-name">
                Halo, <span>{name}</span>
              </h1>
              <p className="db-greeting-sub">Saatnya tampil lebih fresh hari ini.</p>
            </div>
            <div className="db-hero-badge">
              <div className="db-date-chip">
                {new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long" })}
              </div>
            </div>
          </div>

          <div className="db-divider" />

          {/* ── Promo Banner ── */}
          <div className="db-banner">
            <div className="db-banner-left">
              <div className="db-banner-eyebrow">Special Experience</div>
              <h2 className="db-banner-title">
                Tampil Lebih <em>Fresh</em><br />Hari Ini
              </h2>
              <p className="db-banner-body">
                Dapatkan pengalaman grooming premium dengan stylist terbaik UrbanTrim. Dibuat untuk pria yang menghargai detail.
              </p>
              <button className="db-banner-cta" onClick={() => navigate("/services")}>
                Booking Sekarang →
              </button>
            </div>
            <div className="db-banner-right">
              <img
                src={heroImages[currentImage]}
                alt="Promo"
                className={`db-banner-img ${imgLoaded ? "fade-in" : "fade-out"}`}
                onLoad={() => setImgLoaded(true)}
                key={currentImage}
              />
              <div className="db-banner-dots">
                {heroImages.map((_, i) => (
                  <div
                    key={i}
                    className={`db-dot ${currentImage === i ? "active" : ""}`}
                    onClick={() => { setImgLoaded(false); setCurrentImage(i) }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* ── Services ── */}
          <div className="db-section-header">
            <div>
              <div className="db-section-label">Pilihan Layanan</div>
              <h2 className="db-section-title">Layanan Kami</h2>
            </div>
            <button className="db-see-all" onClick={() => navigate("/services")}>Lihat Semua</button>
          </div>

          <div className="db-services-grid">
            {services.map((s, i) => (
              <div key={i} className="db-service-card" onClick={() => navigate("/services")}>
                <div className="db-service-tag">{s.tag}</div>
                <div className="db-service-icon">{s.icon}</div>
                <div className="db-service-title">{s.title}</div>
                <div className="db-service-desc">{s.desc}</div>
              </div>
            ))}
          </div>

          {/* ── Top Stylist ── */}
          <div className="db-section-header">
            <div>
              <div className="db-section-label">Tim Terbaik Kami</div>
              <h2 className="db-section-title">Top Stylist</h2>
            </div>
            <button className="db-see-all" onClick={() => navigate("/stylist")}>Lihat Semua</button>
          </div>

          <div className="db-stylists-grid">
            {stylists.map((st, i) => (
              <div key={i} className="db-stylist-card" onClick={() => navigate("/stylist")}>
                <div className="db-stylist-img-wrap">
                  <img src={st.image} alt={st.name} className="db-stylist-img" />
                  <div className="db-stylist-overlay" />
                  <div className="db-stylist-rating">⭐ {st.rating}</div>
                </div>
                <div className="db-stylist-info">
                  <div className="db-stylist-name">{st.name}</div>
                  <div className="db-stylist-spec">{st.specialty}</div>
                  <div className="db-stylist-bar">
                    <div className="db-stylist-line" />
                    <div className="db-stylist-num">Expert</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="db-footer-strip" />
        </div>

        <BottomNavbar />
      </div>
    </>
  )
}