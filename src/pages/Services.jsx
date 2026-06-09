import { useState } from "react"
import { useNavigate } from "react-router-dom"
import logo from "../assets/logo.png"
import BottomNavbar from "../components/BottomNavbar"
import { FaCut, FaPumpSoap, FaAirFreshener, FaPalette } from "react-icons/fa"

const servicesData = [
  {
    number: "01",
    title: "Haircut",
    desc: "Potongan rambut modern sesuai dengan gaya dan kepribadian terbaikmu.",
    price: 50000,
    icon: <FaCut />,
    tag: "POPULER",
  },
  {
    number: "02",
    title: "Hair Wash",
    desc: "Keramas dengan produk premium untuk sensasi bersih dan rileks maksimal.",
    price: 30000,
    icon: <FaPumpSoap />,
    tag: "RELAX",
  },
  {
    number: "03",
    title: "Shave",
    desc: "Cukur jenggot rapi dan bersih untuk tampilan yang lebih maskulin.",
    price: 25000,
    icon: <FaAirFreshener />,
    tag: "CLEAN",
  },
  {
    number: "04",
    title: "Hair Color",
    desc: "Warna rambut stylish dan tahan lama dengan hasil yang memukau.",
    price: 150000,
    icon: <FaPalette />,
    tag: "EKSKLUSIF",
  },
]

export default function Services() {
  const navigate = useNavigate()
  const [selectedServices, setSelectedServices] = useState([])

  const toggleService = (service) => {
    const exists = selectedServices.find((item) => item.title === service.title)
    if (exists) {
      setSelectedServices(selectedServices.filter((item) => item.title !== service.title))
    } else {
      setSelectedServices([...selectedServices, service])
    }
  }

  const totalPrice = selectedServices.reduce((total, item) => total + item.price, 0)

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

        .sv-root {
          min-height: 100vh;
          background: var(--ink);
          color: #fff;
          font-family: var(--sans);
          overflow-x: hidden;
          position: relative;
        }

        .sv-orb {
          position: fixed; border-radius: 50%; pointer-events: none;
          filter: blur(120px); z-index: 0;
        }
        .sv-orb-1 { width: 500px; height: 500px; background: rgba(201,168,76,0.05); top: -150px; right: -100px; }
        .sv-orb-2 { width: 350px; height: 350px; background: rgba(201,168,76,0.04); bottom: 200px; left: -80px; }

        .sv-grain {
          position: fixed; inset: 0; z-index: 1; pointer-events: none; opacity: 0.025;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
          background-size: 200px;
        }

        /* ── Navbar ── */
        .sv-nav {
          position: sticky; top: 0; z-index: 100;
          height: var(--nav-h);
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 60px;
          background: rgba(8,7,5,0.85);
          backdrop-filter: blur(24px) saturate(180%);
          border-bottom: 0.5px solid var(--border);
        }
        .sv-nav-logo {
          width: 52px; height: 52px; border-radius: 14px;
          object-fit: cover; cursor: pointer;
          border: 1px solid var(--border);
          transition: opacity 0.2s, transform 0.2s;
        }
        .sv-nav-logo:hover { opacity: 0.8; transform: scale(0.97); }
        .sv-nav-links { display: flex; gap: 36px; align-items: center; }
        .sv-nav-link {
          font-family: var(--sans); font-size: 13px; font-weight: 400;
          letter-spacing: 0.08em; text-transform: uppercase;
          color: var(--text-muted); background: none; border: none;
          cursor: pointer; padding: 6px 0; position: relative;
          transition: color 0.2s;
        }
        .sv-nav-link::after {
          content: ''; position: absolute; bottom: 0; left: 0;
          width: 0; height: 0.5px; background: var(--gold);
          transition: width 0.3s ease;
        }
        .sv-nav-link:hover { color: #fff; }
        .sv-nav-link:hover::after { width: 100%; }
        .sv-nav-link.active { color: var(--gold); }
        .sv-nav-link.active::after { width: 100%; }

        /* ── Content ── */
        .sv-content { position: relative; z-index: 2; padding: 0 60px 160px; }

        /* ── Page Hero ── */
        .sv-hero { padding: 72px 0 56px; }
        .sv-badge {
          display: inline-flex; align-items: center; gap: 10px;
          border: 0.5px solid var(--border); border-radius: 100px;
          padding: 8px 18px; margin-bottom: 28px;
        }
        .sv-badge-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--gold); }
        .sv-badge-text {
          font-family: var(--sans); font-size: 10px; letter-spacing: 0.3em;
          text-transform: uppercase; color: var(--gold);
        }
        .sv-hero-title {
          font-family: var(--serif); font-size: clamp(52px, 7vw, 84px);
          font-weight: 300; line-height: 1; letter-spacing: -0.02em;
        }
        .sv-hero-title em { color: var(--gold); font-style: italic; }
        .sv-hero-desc {
          font-family: var(--sans); font-size: 16px; font-weight: 300;
          color: var(--text-muted); margin-top: 18px; max-width: 520px; line-height: 1.8;
        }
        .sv-hero-rule {
          display: flex; align-items: center; gap: 10px; margin-top: 36px;
        }
        .sv-rule-gold { width: 64px; height: 0.5px; background: var(--gold); }
        .sv-rule-dot { width: 4px; height: 4px; border-radius: 50%; background: var(--gold); opacity: 0.6; }
        .sv-rule-dim { width: 48px; height: 0.5px; background: var(--border-subtle); }

        .sv-divider {
          width: 100%; height: 0.5px;
          background: linear-gradient(90deg, transparent, var(--border), transparent);
          margin-bottom: 56px;
        }

        /* ── Service Cards ── */
        .sv-cards { display: flex; flex-direction: column; gap: 16px; }

        .sv-card {
          position: relative; overflow: hidden;
          border-radius: 24px;
          border: 0.5px solid var(--border-subtle);
          background: var(--surface2);
          padding: 36px 40px;
          display: flex; align-items: center; justify-content: space-between;
          cursor: pointer;
          transition: transform 0.3s ease, border-color 0.3s ease, background 0.3s ease;
        }
        .sv-card::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
          background: linear-gradient(90deg, transparent, var(--gold-light), transparent);
          opacity: 0; transition: opacity 0.35s;
        }
        .sv-card:hover { transform: translateY(-3px); border-color: var(--border); background: var(--surface3); }
        .sv-card:hover::before { opacity: 0.6; }
        .sv-card.selected {
          border-color: rgba(201,168,76,0.35);
          background: rgba(201,168,76,0.05);
        }
        .sv-card.selected::before { opacity: 1; }

        .sv-card-left { display: flex; align-items: center; gap: 36px; position: relative; z-index: 2; }

        .sv-card-icon-wrap {
          flex-shrink: 0;
          width: 88px; height: 88px; border-radius: 22px;
          background: var(--gold-dim); border: 0.5px solid var(--border);
          display: flex; align-items: center; justify-content: center;
          color: var(--gold); font-size: 28px;
          transition: transform 0.3s, background 0.3s;
        }
        .sv-card:hover .sv-card-icon-wrap,
        .sv-card.selected .sv-card-icon-wrap {
          transform: scale(1.06);
          background: rgba(201,168,76,0.18);
        }

        .sv-card-body {}
        .sv-card-num {
          font-family: var(--sans); font-size: 10px; letter-spacing: 0.25em;
          text-transform: uppercase; color: var(--gold); margin-bottom: 6px;
        }
        .sv-card-title {
          font-family: var(--serif); font-size: clamp(28px, 3vw, 36px);
          font-weight: 400; color: #fff; letter-spacing: -0.01em; line-height: 1;
        }
        .sv-card-desc {
          font-family: var(--sans); font-size: 14px; font-weight: 300;
          color: var(--text-muted); margin-top: 10px; line-height: 1.7;
          max-width: 480px;
        }
        .sv-card-footer { display: flex; align-items: center; gap: 14px; margin-top: 18px; }
        .sv-card-price {
          font-family: var(--serif); font-size: 28px; font-weight: 500;
          color: var(--gold); letter-spacing: -0.01em;
        }
        .sv-card-tag {
          font-family: var(--sans); font-size: 9px; letter-spacing: 0.2em;
          text-transform: uppercase; color: var(--gold);
          border: 0.5px solid var(--border); border-radius: 100px;
          padding: 4px 12px;
        }

        /* Check button */
        .sv-check {
          flex-shrink: 0; position: relative; z-index: 2;
          width: 48px; height: 48px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 18px;
          transition: all 0.25s ease;
        }
        .sv-check.unchecked {
          border: 0.5px solid rgba(255,255,255,0.15);
          color: transparent; background: transparent;
        }
        .sv-check.checked {
          border: 1.5px solid var(--gold);
          background: var(--gold); color: var(--ink); font-weight: 700;
        }

        /* ── Booking Bar ── */
        .sv-booking-bar {
          position: fixed; bottom: 0; left: 0; right: 0; z-index: 200;
          border-top: 0.5px solid var(--border);
          background: rgba(8,7,5,0.92);
          backdrop-filter: blur(32px) saturate(180%);
          padding: 20px 60px;
        }
        .sv-booking-inner {
          display: flex; align-items: center; justify-content: space-between;
        }
        .sv-booking-label {
          font-family: var(--sans); font-size: 10px; letter-spacing: 0.25em;
          text-transform: uppercase; color: var(--gold); margin-bottom: 6px;
        }
        .sv-booking-total {
          font-family: var(--serif); font-size: 36px; font-weight: 400;
          color: #fff; letter-spacing: -0.01em;
        }
        .sv-booking-total span { color: var(--gold); }
        .sv-booking-btn {
          display: inline-flex; align-items: center; gap: 12px;
          font-family: var(--sans); font-size: 12px; font-weight: 500;
          letter-spacing: 0.15em; text-transform: uppercase;
          color: var(--ink); background: var(--gold);
          border: none; padding: 16px 36px; border-radius: 100px;
          cursor: pointer; transition: opacity 0.2s, transform 0.2s;
        }
        .sv-booking-btn:hover { opacity: 0.88; transform: translateY(-1px); }
        .sv-booking-count {
          display: inline-flex; align-items: center; justify-content: center;
          width: 22px; height: 22px; border-radius: 50%;
          background: var(--ink); color: var(--gold);
          font-size: 11px; font-weight: 700;
        }
      `}</style>

      <div className="sv-root">
        <div className="sv-orb sv-orb-1" />
        <div className="sv-orb sv-orb-2" />
        <div className="sv-grain" />

        {/* ── Navbar ── */}
        <nav className="sv-nav">
          <img
            src={logo}
            alt="UrbanTrim"
            className="sv-nav-logo"
            onClick={() => navigate("/dashboard")}
          />
          <div className="sv-nav-links">
            <button className="sv-nav-link" onClick={() => navigate("/dashboard")}>Beranda</button>
            <button className="sv-nav-link active" onClick={() => navigate("/services")}>Services</button>
            <button className="sv-nav-link" onClick={() => navigate("/history")}>Riwayat</button>
            <button className="sv-nav-link" onClick={() => navigate("/profile")}>Profil</button>
          </div>
        </nav>

        {/* ── Content ── */}
        <div className="sv-content">

          {/* Hero */}
          <div className="sv-hero">
            <div className="sv-badge">
              <div className="sv-badge-dot" />
              <span className="sv-badge-text">Premium Grooming</span>
            </div>
            <h1 className="sv-hero-title">
              Pilih <em>Layanan</em>
            </h1>
            <p className="sv-hero-desc">
              Pilih beberapa layanan favoritmu dan nikmati pengalaman grooming premium bersama UrbanTrim.
            </p>
            <div className="sv-hero-rule">
              <div className="sv-rule-gold" />
              <div className="sv-rule-dot" />
              <div className="sv-rule-dim" />
            </div>
          </div>

          <div className="sv-divider" />

          {/* ── Cards ── */}
          <div className="sv-cards">
            {servicesData.map((service, index) => {
              const isSelected = !!selectedServices.find((item) => item.title === service.title)
              return (
                <div
                  key={index}
                  className={`sv-card ${isSelected ? "selected" : ""}`}
                  onClick={() => toggleService(service)}
                >
                  <div className="sv-card-left">
                    <div className="sv-card-icon-wrap">{service.icon}</div>
                    <div className="sv-card-body">
                      <div className="sv-card-num">{service.number}</div>
                      <div className="sv-card-title">{service.title}</div>
                      <div className="sv-card-desc">{service.desc}</div>
                      <div className="sv-card-footer">
                        <div className="sv-card-price">
                          Rp {service.price.toLocaleString("id-ID")}
                        </div>
                        <div className="sv-card-tag">{service.tag}</div>
                      </div>
                    </div>
                  </div>

                  <div className={`sv-check ${isSelected ? "checked" : "unchecked"}`}>✓</div>
                </div>
              )
            })}
          </div>
        </div>

        {/* ── Booking Bar ── */}
        {selectedServices.length > 0 && (
          <div className="sv-booking-bar">
            <div className="sv-booking-inner">
              <div>
                <div className="sv-booking-label">{selectedServices.length} layanan dipilih</div>
                <div className="sv-booking-total">
                  Rp <span>{totalPrice.toLocaleString("id-ID")}</span>
                </div>
              </div>
              <button
                className="sv-booking-btn"
                onClick={() =>
                  navigate("/stylist", {
                    state: {
                      service: selectedServices.map((item) => item.title).join(" + "),
                      totalPrice,
                    },
                  })
                }
              >
                Lanjut Pilih Stylist
                <span className="sv-booking-count">{selectedServices.length}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  )
}