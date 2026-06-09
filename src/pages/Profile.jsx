import { useNavigate } from "react-router-dom"
import { useState, useEffect } from "react"
import axios from "axios"
import logo from "../assets/logo.png"

export default function Profile() {
  const navigate = useNavigate()

  const userName = localStorage.getItem("user_name") || "Guest"
  const userEmail = localStorage.getItem("user_email") || "-"
  const initials = userName.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2)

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

  const handleLogout = () => {
  localStorage.removeItem("user_name")
  localStorage.removeItem("user_email")
  localStorage.removeItem("token") // kalau ada token login

  navigate("/")
}

  const totalBooking = bookings.length
  const pendingBooking = bookings.filter(item => item.status === "pending").length
  const completedBooking = bookings.filter(item => item.status === "completed").length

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

        .pf-root {
          min-height: 100vh;
          background: var(--ink);
          color: #fff;
          font-family: var(--sans);
          overflow-x: hidden;
          position: relative;
        }

        .pf-orb {
          position: fixed; border-radius: 50%; pointer-events: none;
          filter: blur(120px); z-index: 0;
        }
        .pf-orb-1 { width: 500px; height: 500px; background: rgba(201,168,76,0.05); top: -100px; right: -100px; }
        .pf-orb-2 { width: 300px; height: 300px; background: rgba(201,168,76,0.03); bottom: 100px; left: -60px; }

        .pf-grain {
          position: fixed; inset: 0; z-index: 1; pointer-events: none; opacity: 0.025;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
          background-size: 200px;
        }

        /* Navbar */
        .pf-nav {
          position: sticky; top: 0; z-index: 100;
          height: var(--nav-h);
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 60px;
          background: rgba(8,7,5,0.85);
          backdrop-filter: blur(24px) saturate(180%);
          border-bottom: 0.5px solid var(--border);
        }
        .pf-nav-logo {
          width: 52px; height: 52px; border-radius: 14px; object-fit: cover;
          cursor: pointer; border: 1px solid var(--border);
          transition: opacity 0.2s, transform 0.2s;
        }
        .pf-nav-logo:hover { opacity: 0.8; transform: scale(0.97); }
        .pf-nav-links { display: flex; gap: 36px; align-items: center; }
        .pf-nav-link {
          font-family: var(--sans); font-size: 13px; font-weight: 400;
          letter-spacing: 0.08em; text-transform: uppercase;
          color: var(--text-muted); background: none; border: none;
          cursor: pointer; padding: 6px 0; position: relative; transition: color 0.2s;
        }
        .pf-nav-link::after {
          content: ''; position: absolute; bottom: 0; left: 0;
          width: 0; height: 0.5px; background: var(--gold); transition: width 0.3s ease;
        }
        .pf-nav-link:hover { color: #fff; }
        .pf-nav-link:hover::after { width: 100%; }
        .pf-nav-link.active { color: var(--gold); }
        .pf-nav-link.active::after { width: 100%; }

        /* Page layout */
        .pf-content { position: relative; z-index: 2; padding: 72px 60px 120px; }

        /* Hero */
        .pf-hero { margin-bottom: 64px; }
        .pf-hero-label {
          font-family: var(--sans); font-size: 10px; letter-spacing: 0.3em;
          text-transform: uppercase; color: var(--gold); margin-bottom: 20px;
          display: flex; align-items: center; gap: 10px;
        }
        .pf-hero-label::before { content: ''; display: block; width: 20px; height: 0.5px; background: var(--gold); }
        .pf-hero-title {
          font-family: var(--serif); font-size: clamp(52px, 7vw, 80px);
          font-weight: 300; line-height: 1; letter-spacing: -0.02em; color: #fff;
        }
        .pf-hero-title em { color: var(--gold); font-style: italic; }
        .pf-hero-desc {
          font-family: var(--sans); font-size: 16px; font-weight: 300;
          color: var(--text-muted); margin-top: 20px; max-width: 480px; line-height: 1.8;
        }

        /* Main grid: sidebar + right */
        .pf-grid {
          display: grid;
          grid-template-columns: 340px 1fr;
          gap: 20px;
          align-items: start;
        }

        /* ── Sidebar (identity card) ── */
        .pf-sidebar {
          background: var(--surface2);
          border: 0.5px solid var(--border-subtle);
          border-radius: 28px;
          padding: 40px 36px;
          position: relative; overflow: hidden;
        }
        .pf-sidebar::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
          background: linear-gradient(90deg, transparent, var(--gold-light), transparent);
          opacity: 0.7;
        }
        .pf-avatar {
          width: 88px; height: 88px; border-radius: 50%;
          background: var(--gold-dim); border: 1.5px solid var(--border);
          display: flex; align-items: center; justify-content: center;
          font-family: var(--serif); font-size: 32px; font-weight: 500;
          color: var(--gold); margin-bottom: 28px;
          position: relative;
        }
        .pf-avatar-ring {
          position: absolute; inset: -6px; border-radius: 50%;
          border: 0.5px solid var(--border); pointer-events: none;
        }
        .pf-sidebar-name-label {
          font-family: var(--sans); font-size: 10px; letter-spacing: 0.2em;
          text-transform: uppercase; color: var(--text-dim); margin-bottom: 8px;
        }
        .pf-sidebar-name {
          font-family: var(--serif); font-size: 30px; font-weight: 400;
          color: #fff; line-height: 1.1; margin-bottom: 6px;
          word-break: break-word;
        }
        .pf-sidebar-email {
          font-family: var(--sans); font-size: 13px; font-weight: 300;
          color: var(--text-muted); margin-bottom: 20px;
          word-break: break-all;
        }
        .pf-sidebar-divider {
          width: 100%; height: 0.5px;
          background: linear-gradient(90deg, transparent, var(--border), transparent);
          margin: 24px 0;
        }
        .pf-google-badge {
          display: inline-flex; align-items: center; gap: 8px;
          border: 0.5px solid var(--border); border-radius: 100px;
          padding: 7px 14px;
        }
        .pf-google-dot { width: 6px; height: 6px; border-radius: 50%; background: #4AC58C; }
        .pf-google-text {
          font-family: var(--sans); font-size: 11px; letter-spacing: 0.05em;
          color: #4AC58C;
        }

        /* ── Right column ── */
        .pf-right { display: flex; flex-direction: column; gap: 20px; }

        /* Stats row */
        .pf-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
        .pf-stat-card {
          background: var(--surface2);
          border: 0.5px solid var(--border-subtle);
          border-radius: 24px; padding: 32px 28px;
          position: relative; overflow: hidden;
          transition: border-color 0.2s, transform 0.2s;
        }
        .pf-stat-card:hover { border-color: var(--border); transform: translateY(-2px); }
        .pf-stat-card::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
          background: linear-gradient(90deg, transparent, var(--gold-light), transparent);
          opacity: 0.4;
        }
        .pf-stat-label {
          font-family: var(--sans); font-size: 10px; letter-spacing: 0.2em;
          text-transform: uppercase; color: var(--text-dim); margin-bottom: 16px;
          display: flex; align-items: center; gap: 8px;
        }
        .pf-stat-label::before { content: ''; display: block; width: 12px; height: 0.5px; background: var(--gold); opacity: 0.5; }
        .pf-stat-value {
          font-family: var(--serif); font-size: 52px; font-weight: 300;
          line-height: 1; letter-spacing: -0.02em;
        }
        .pf-stat-value.gold { color: var(--gold); }
        .pf-stat-value.green { color: #4AC58C; }
        .pf-stat-sub {
          font-family: var(--sans); font-size: 12px; font-weight: 300;
          color: var(--text-dim); margin-top: 8px;
        }

        /* Activity card */
        .pf-activity {
          background: var(--surface2);
          border: 0.5px solid var(--border-subtle);
          border-radius: 24px; padding: 36px 36px;
          position: relative; overflow: hidden;
        }
        .pf-activity::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
          background: linear-gradient(90deg, transparent, var(--gold-light), transparent);
          opacity: 0.4;
        }
        .pf-activity-title {
          font-family: var(--serif); font-size: 26px; font-weight: 400;
          color: #fff; margin-bottom: 24px;
        }
        .pf-activity-title em { color: var(--gold); font-style: italic; }

        /* Progress bar */
        .pf-progress-wrap { margin-bottom: 8px; }
        .pf-progress-labels {
          display: flex; justify-content: space-between; align-items: center;
          margin-bottom: 10px;
        }
        .pf-progress-name {
          font-family: var(--sans); font-size: 12px; color: var(--text-muted);
          letter-spacing: 0.05em;
        }
        .pf-progress-pct {
          font-family: var(--sans); font-size: 12px; color: var(--text-dim);
        }
        .pf-progress-track {
          width: 100%; height: 3px; background: var(--border-subtle);
          border-radius: 100px; overflow: hidden; margin-bottom: 16px;
        }
        .pf-progress-fill {
          height: 100%; border-radius: 100px;
          background: linear-gradient(90deg, var(--gold), var(--gold-light));
          transition: width 0.6s ease;
        }
        .pf-progress-fill.green { background: linear-gradient(90deg, #2f9e6e, #4AC58C); }

        /* Action buttons */
        .pf-actions {
          background: var(--surface2);
          border: 0.5px solid var(--border-subtle);
          border-radius: 24px; padding: 32px 36px;
          position: relative; overflow: hidden;
        }
        .pf-actions::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
          background: linear-gradient(90deg, transparent, var(--gold-light), transparent);
          opacity: 0.4;
        }
        .pf-actions-title {
          font-family: var(--sans); font-size: 10px; letter-spacing: 0.2em;
          text-transform: uppercase; color: var(--text-dim); margin-bottom: 20px;
        }
        .pf-btn-row { display: flex; gap: 12px; }
        .pf-btn-primary {
          flex: 1;
          font-family: var(--sans); font-size: 12px; font-weight: 500;
          letter-spacing: 0.15em; text-transform: uppercase;
          color: var(--ink); background: var(--gold);
          border: none; padding: 15px 24px; border-radius: 100px;
          cursor: pointer; transition: opacity 0.2s, transform 0.2s;
        }
        .pf-btn-primary:hover { opacity: 0.88; transform: translateY(-1px); }
        .pf-btn-secondary {
          flex: 1;
          font-family: var(--sans); font-size: 12px; font-weight: 400;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: var(--text-muted); background: transparent;
          border: 0.5px solid var(--border-subtle); padding: 15px 24px; border-radius: 100px;
          cursor: pointer; transition: border-color 0.2s, color 0.2s, transform 0.2s;
        }
        .pf-btn-secondary:hover { border-color: var(--border); color: #fff; transform: translateY(-1px); }
      `}</style>

      <div className="pf-root">
        <div className="pf-orb pf-orb-1" />
        <div className="pf-orb pf-orb-2" />
        <div className="pf-grain" />

        {/* Navbar */}
        <nav className="pf-nav">
          <img src={logo} alt="UrbanTrim" className="pf-nav-logo" onClick={() => navigate("/dashboard")} />
          <div className="pf-nav-links">
            <button className="pf-nav-link" onClick={() => navigate("/dashboard")}>Beranda</button>
            <button className="pf-nav-link" onClick={() => navigate("/services")}>Services</button>
            <button className="pf-nav-link" onClick={() => navigate("/history")}>Riwayat</button>
            <button className="pf-nav-link active" onClick={() => navigate("/profile")}>Profil</button>
          </div>
        </nav>

        <div className="pf-content">

          {/* Hero */}
          <div className="pf-hero">
            <div className="pf-hero-label">UrbanTrim Profile</div>
            <h1 className="pf-hero-title">Profil <em>Saya</em></h1>
            <p className="pf-hero-desc">
              Kelola informasi akun UrbanTrim milikmu dengan tampilan modern dan premium.
            </p>
          </div>

          {/* Main grid */}
          <div className="pf-grid">

            {/* ── Sidebar ── */}
            <div className="pf-sidebar">
              <div className="pf-avatar">
                {initials}
                <div className="pf-avatar-ring" />
              </div>

              <div className="pf-sidebar-name-label">Nama Pengguna</div>
              <div className="pf-sidebar-name">{userName}</div>
              <div className="pf-sidebar-email">{userEmail}</div>

              <div className="pf-sidebar-divider" />

              <div className="pf-google-badge">
                <div className="pf-google-dot" />
                <span className="pf-google-text">Login via Google Account</span>
              </div>
            </div>

            {/* ── Right column ── */}
            <div className="pf-right">

              {/* Stats */}
              <div className="pf-stats">
                <div className="pf-stat-card">
                  <div className="pf-stat-label">Total Booking</div>
                  <div className="pf-stat-value gold">{totalBooking}</div>
                  <div className="pf-stat-sub">semua waktu</div>
                </div>
                <div className="pf-stat-card">
                  <div className="pf-stat-label">Pending</div>
                  <div className="pf-stat-value gold">{pendingBooking}</div>
                  <div className="pf-stat-sub">menunggu konfirmasi</div>
                </div>
                <div className="pf-stat-card">
                  <div className="pf-stat-label">Completed</div>
                  <div className="pf-stat-value green">{completedBooking}</div>
                  <div className="pf-stat-sub">berhasil selesai</div>
                </div>
              </div>

              {/* Activity breakdown */}
              <div className="pf-activity">
                <div className="pf-activity-title">Ringkasan <em>Aktivitas</em></div>

                <div className="pf-progress-wrap">
                  <div className="pf-progress-labels">
                    <span className="pf-progress-name">Completed</span>
                    <span className="pf-progress-pct">
                      {totalBooking > 0 ? Math.round((completedBooking / totalBooking) * 100) : 0}%
                    </span>
                  </div>
                  <div className="pf-progress-track">
                    <div
                      className="pf-progress-fill green"
                      style={{ width: totalBooking > 0 ? `${(completedBooking / totalBooking) * 100}%` : "0%" }}
                    />
                  </div>
                </div>

                <div className="pf-progress-wrap">
                  <div className="pf-progress-labels">
                    <span className="pf-progress-name">Pending</span>
                    <span className="pf-progress-pct">
                      {totalBooking > 0 ? Math.round((pendingBooking / totalBooking) * 100) : 0}%
                    </span>
                  </div>
                  <div className="pf-progress-track">
                    <div
                      className="pf-progress-fill"
                      style={{ width: totalBooking > 0 ? `${(pendingBooking / totalBooking) * 100}%` : "0%" }}
                    />
                  </div>
                </div>
              </div>

              {/* Actions */}
<div className="pf-actions">
  <div className="pf-actions-title">Navigasi Cepat</div>

  <div className="pf-btn-row">
    <button
      className="pf-btn-primary"
      onClick={() => navigate("/services")}
    >
      Booking Sekarang →
    </button>

    <button
      className="pf-btn-secondary"
      onClick={() => navigate("/history")}
    >
      Lihat Riwayat
    </button>

    <button
      className="pf-btn-secondary"
      onClick={handleLogout}
    >
      Logout
    </button>
  </div>
</div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}