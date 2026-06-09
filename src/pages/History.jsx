import { useNavigate } from "react-router-dom"
import logo from "../assets/logo.png"
import { useState, useEffect } from "react"
import axios from "axios"
import { FaClock, FaWallet } from "react-icons/fa"

export default function History() {
  const navigate = useNavigate()
  const [bookings, setBookings] = useState([])

  useEffect(() => { fetchBookings() }, [])

  const fetchBookings = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/bookings")
      setBookings(res.data.bookings || [])
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');

        :root {
          --gold: #C9A84C;
          --gold-light: #E8C97E;
          --gold-dim: rgba(201,168,76,0.12);
          --ink: #080705;
          --surface2: #141310;
          --surface3: #1A1916;
          --border: rgba(201,168,76,0.15);
          --border-subtle: rgba(255,255,255,0.06);
          --text-muted: rgba(255,255,255,0.45);
          --text-dim: rgba(255,255,255,0.22);
          --serif: 'Cormorant Garamond', Georgia, serif;
          --sans: 'DM Sans', sans-serif;
          --nav-h: 76px;
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .hi-root {
          min-height: 100vh;
          background: var(--ink);
          color: #fff;
          font-family: var(--sans);
          overflow-x: hidden;
          position: relative;
        }

        .hi-orb {
          position: fixed; border-radius: 50%; pointer-events: none;
          filter: blur(120px); z-index: 0;
        }
        .hi-orb-1 { width: 500px; height: 500px; background: rgba(201,168,76,0.05); top: -100px; right: -150px; }
        .hi-orb-2 { width: 350px; height: 350px; background: rgba(201,168,76,0.03); bottom: 100px; left: -80px; }

        .hi-grain {
          position: fixed; inset: 0; z-index: 1; pointer-events: none; opacity: 0.025;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
          background-size: 200px;
        }

        /* Navbar */
        .hi-nav {
          position: sticky; top: 0; z-index: 100;
          height: var(--nav-h);
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 60px;
          background: rgba(8,7,5,0.85);
          backdrop-filter: blur(24px) saturate(180%);
          border-bottom: 0.5px solid var(--border);
        }
        .hi-nav-logo {
          width: 52px; height: 52px; border-radius: 14px; object-fit: cover;
          cursor: pointer; border: 1px solid var(--border);
          transition: opacity 0.2s, transform 0.2s;
        }
        .hi-nav-logo:hover { opacity: 0.8; transform: scale(0.97); }
        .hi-nav-links { display: flex; gap: 36px; align-items: center; }
        .hi-nav-link {
          font-family: var(--sans); font-size: 13px; font-weight: 400;
          letter-spacing: 0.08em; text-transform: uppercase;
          color: var(--text-muted); background: none; border: none;
          cursor: pointer; padding: 6px 0; position: relative; transition: color 0.2s;
        }
        .hi-nav-link::after {
          content: ''; position: absolute; bottom: 0; left: 0;
          width: 0; height: 0.5px; background: var(--gold); transition: width 0.3s ease;
        }
        .hi-nav-link:hover { color: #fff; }
        .hi-nav-link:hover::after { width: 100%; }
        .hi-nav-link.active { color: var(--gold); }
        .hi-nav-link.active::after { width: 100%; }

        /* Content */
        .hi-content { position: relative; z-index: 2; padding: 72px 60px 120px; }

        /* Hero */
        .hi-hero { margin-bottom: 72px; }
        .hi-hero-label {
          font-family: var(--sans); font-size: 10px; letter-spacing: 0.3em;
          text-transform: uppercase; color: var(--gold); margin-bottom: 20px;
          display: flex; align-items: center; gap: 10px;
        }
        .hi-hero-label::before { content: ''; display: block; width: 20px; height: 0.5px; background: var(--gold); }
        .hi-hero-title {
          font-family: var(--serif); font-size: clamp(52px, 7vw, 80px);
          font-weight: 300; line-height: 1; letter-spacing: -0.02em; color: #fff;
        }
        .hi-hero-title em { color: var(--gold); font-style: italic; }
        .hi-hero-desc {
          font-family: var(--sans); font-size: 16px; font-weight: 300;
          color: var(--text-muted); margin-top: 20px; max-width: 520px; line-height: 1.8;
        }
        .hi-divider {
          width: 100%; height: 0.5px;
          background: linear-gradient(90deg, transparent, var(--border), transparent);
          margin: 56px 0;
        }

        /* Empty state */
        .hi-empty {
          display: flex; flex-direction: column; align-items: center;
          padding: 80px 0 60px; text-align: center;
        }
        .hi-empty-icon {
          width: 100px; height: 100px; border-radius: 50%;
          background: var(--surface2); border: 0.5px solid var(--border);
          display: flex; align-items: center; justify-content: center;
          color: var(--gold); font-size: 36px; margin-bottom: 32px;
        }
        .hi-empty-title {
          font-family: var(--serif); font-size: 44px; font-weight: 300; color: #fff;
          margin-bottom: 12px;
        }
        .hi-empty-sub {
          font-family: var(--sans); font-size: 15px; font-weight: 300;
          color: var(--text-muted); margin-bottom: 40px;
        }
        .hi-empty-btn {
          font-family: var(--sans); font-size: 12px; font-weight: 500;
          letter-spacing: 0.15em; text-transform: uppercase;
          color: var(--ink); background: var(--gold);
          border: none; padding: 16px 36px; border-radius: 100px;
          cursor: pointer; transition: opacity 0.2s, transform 0.2s;
        }
        .hi-empty-btn:hover { opacity: 0.88; transform: translateY(-1px); }

        /* Booking card */
        .hi-card {
          background: var(--surface2);
          border: 0.5px solid var(--border-subtle);
          border-radius: 28px; padding: 44px 48px;
          margin-bottom: 20px; position: relative; overflow: hidden;
        }
        .hi-card::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
          background: linear-gradient(90deg, transparent, var(--gold-light), transparent);
          opacity: 0.5;
        }

        /* Card top row */
        .hi-card-top {
          display: flex; align-items: flex-start; justify-content: space-between;
          margin-bottom: 36px; padding-bottom: 36px;
          border-bottom: 0.5px solid var(--border-subtle);
        }
        .hi-card-id-label {
          font-family: var(--sans); font-size: 10px; letter-spacing: 0.2em;
          text-transform: uppercase; color: var(--text-dim); margin-bottom: 10px;
          display: flex; align-items: center; gap: 8px;
        }
        .hi-card-id-label::before { content: ''; display: block; width: 16px; height: 0.5px; background: var(--gold); opacity: 0.5; }
        .hi-card-id {
          font-family: var(--serif); font-size: 40px; font-weight: 400;
          color: var(--gold); letter-spacing: -0.01em;
        }
        .hi-card-price-label {
          font-family: var(--sans); font-size: 10px; letter-spacing: 0.2em;
          text-transform: uppercase; color: var(--text-dim); margin-bottom: 10px;
          text-align: right;
        }
        .hi-card-price {
          font-family: var(--serif); font-size: 40px; font-weight: 400;
          color: #fff; letter-spacing: -0.01em; text-align: right;
        }

        /* Info grid */
        .hi-info-grid {
          display: grid; grid-template-columns: repeat(5, 1fr); gap: 12px;
          margin-bottom: 32px;
        }
        .hi-info-cell {
          background: var(--ink); border: 0.5px solid var(--border-subtle);
          border-radius: 18px; padding: 20px 22px;
        }
        .hi-info-label {
          font-family: var(--sans); font-size: 10px; letter-spacing: 0.15em;
          text-transform: uppercase; color: var(--text-dim); margin-bottom: 12px;
        }
        .hi-info-value {
          font-family: var(--serif); font-size: 20px; font-weight: 400;
          color: #fff; line-height: 1.2;
        }
        .hi-info-value.gold { color: var(--gold); }
        .hi-info-wallet {
          display: flex; align-items: center; gap: 8px;
        }
        .hi-info-wallet-icon { color: var(--gold); font-size: 14px; flex-shrink: 0; }
        .hi-info-wallet-text {
          font-family: var(--serif); font-size: 20px; font-weight: 400;
          color: #fff; text-transform: uppercase;
        }

        /* Card bottom */
        .hi-card-bottom {
          display: flex; align-items: center; justify-content: space-between;
          padding-top: 28px; border-top: 0.5px solid var(--border-subtle);
        }
        .hi-card-date {
          font-family: var(--sans); font-size: 12px; color: var(--text-dim);
          letter-spacing: 0.05em;
        }
        .hi-status-badge {
          font-family: var(--sans); font-size: 10px; letter-spacing: 0.15em;
          text-transform: uppercase; font-weight: 500;
          padding: 8px 20px; border-radius: 100px;
          background: rgba(74, 197, 140, 0.08);
          border: 0.5px solid rgba(74, 197, 140, 0.25);
          color: #4AC58C;
        }
      `}</style>

      <div className="hi-root">
        <div className="hi-orb hi-orb-1" />
        <div className="hi-orb hi-orb-2" />
        <div className="hi-grain" />

        {/* Navbar */}
        <nav className="hi-nav">
          <img src={logo} alt="UrbanTrim" className="hi-nav-logo" onClick={() => navigate("/dashboard")} />
          <div className="hi-nav-links">
            <button className="hi-nav-link" onClick={() => navigate("/dashboard")}>Beranda</button>
            <button className="hi-nav-link" onClick={() => navigate("/services")}>Services</button>
            <button className="hi-nav-link active" onClick={() => navigate("/history")}>Riwayat</button>
            <button className="hi-nav-link" onClick={() => navigate("/profile")}>Profil</button>
          </div>
        </nav>

        <div className="hi-content">

          {/* Hero */}
          <div className="hi-hero">
            <div className="hi-hero-label">UrbanTrim History</div>
            <h1 className="hi-hero-title">
              Riwayat <em>Booking</em>
            </h1>
            <p className="hi-hero-desc">
              Semua booking yang sudah berhasil dibayar akan muncul di sini.
            </p>
          </div>

          <div className="hi-divider" />

          {/* Empty state */}
          {bookings.length === 0 && (
            <div className="hi-empty">
              <div className="hi-empty-icon"><FaClock /></div>
              <div className="hi-empty-title">Belum Ada <em style={{ fontStyle: "italic", color: "var(--gold)" }}>Booking</em></div>
              <div className="hi-empty-sub">Booking yang sudah dibayar akan muncul di sini.</div>
              <button className="hi-empty-btn" onClick={() => navigate("/services")}>
                Booking Sekarang →
              </button>
            </div>
          )}

          {/* Booking list */}
          {bookings.map((item, index) => (
            <div key={index} className="hi-card">

              {/* Top */}
              <div className="hi-card-top">
                <div>
                  <div className="hi-card-id-label">Nomor Booking</div>
                  <div className="hi-card-id">Booking #{item.id}</div>
                </div>
                <div>
                  <div className="hi-card-price-label">Total Pembayaran</div>
                  <div className="hi-card-price">Rp {item.total_price?.toLocaleString("id-ID")}</div>
                </div>
              </div>

              {/* Info grid */}
              <div className="hi-info-grid">
                <div className="hi-info-cell">
                  <div className="hi-info-label">Layanan</div>
                  <div className="hi-info-value gold">{item.service}</div>
                </div>
                <div className="hi-info-cell">
                  <div className="hi-info-label">Stylist</div>
                  <div className="hi-info-value">{item.stylist}</div>
                </div>
                <div className="hi-info-cell">
                  <div className="hi-info-label">Tanggal</div>
                  <div className="hi-info-value">{item.booking_date}</div>
                </div>
                <div className="hi-info-cell">
                  <div className="hi-info-label">Jam</div>
                  <div className="hi-info-value">{item.booking_time}</div>
                </div>
                <div className="hi-info-cell">
                  <div className="hi-info-label">Pembayaran</div>
                  <div className="hi-info-wallet">
                    <FaWallet className="hi-info-wallet-icon" />
                    <span className="hi-info-wallet-text">{item.payment_method}</span>
                  </div>
                </div>
              </div>

              {/* Bottom */}
              <div className="hi-card-bottom">
                <div className="hi-card-date">{item.created_at}</div>
                <div className="hi-status-badge">{item.status}</div>
              </div>

            </div>
          ))}

        </div>
      </div>
    </>
  )
}