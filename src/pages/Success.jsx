import { useNavigate } from "react-router-dom"
import { FaCheck, FaArrowRight, FaWallet, FaClipboardCheck, FaHeart, FaHistory } from "react-icons/fa"

export default function Success() {
  const navigate = useNavigate()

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
          --green: #4AC58C;
          --green-dim: rgba(74,197,140,0.10);
          --green-border: rgba(74,197,140,0.22);
          --pink: #E87DA8;
          --pink-dim: rgba(232,125,168,0.10);
          --serif: 'Cormorant Garamond', Georgia, serif;
          --sans: 'DM Sans', sans-serif;
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .sc-root {
          min-height: 100vh;
          background: var(--ink);
          color: #fff;
          font-family: var(--sans);
          display: flex; align-items: center; justify-content: center;
          padding: 48px 24px;
          position: relative; overflow: hidden;
        }

        .sc-orb-1 {
          position: fixed; border-radius: 50%; pointer-events: none;
          filter: blur(140px); z-index: 0;
          width: 560px; height: 560px;
          background: rgba(74,197,140,0.04);
          top: -150px; left: 50%; transform: translateX(-50%);
        }
        .sc-orb-2 {
          position: fixed; border-radius: 50%; pointer-events: none;
          filter: blur(120px); z-index: 0;
          width: 400px; height: 400px;
          background: rgba(201,168,76,0.04);
          bottom: -80px; right: -100px;
        }

        .sc-grain {
          position: fixed; inset: 0; z-index: 1; pointer-events: none; opacity: 0.025;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
          background-size: 200px;
        }

        /* Main card */
        .sc-card {
          position: relative; z-index: 2;
          width: 100%; max-width: 720px;
          background: var(--surface2);
          border: 0.5px solid var(--border-subtle);
          border-radius: 36px;
          padding: 64px 60px;
          overflow: hidden;
        }
        .sc-card::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
          background: linear-gradient(90deg, transparent, var(--gold-light), transparent);
          opacity: 0.6;
        }

        /* Check icon */
        .sc-icon-wrap {
          display: flex; justify-content: center; margin-bottom: 48px;
        }
        .sc-icon-outer {
          width: 80px; height: 80px; border-radius: 50%;
          background: var(--green-dim);
          border: 0.5px solid var(--green-border);
          display: flex; align-items: center; justify-content: center;
          position: relative;
        }
        .sc-icon-ring {
          position: absolute; inset: -8px; border-radius: 50%;
          border: 0.5px solid var(--green-border);
          opacity: 0.4;
        }
        .sc-icon-ring-2 {
          position: absolute; inset: -18px; border-radius: 50%;
          border: 0.5px solid var(--green-border);
          opacity: 0.15;
        }
        .sc-check { color: var(--green); font-size: 26px; }

        /* Header text */
        .sc-header { text-align: center; margin-bottom: 56px; }
        .sc-status-label {
          display: inline-flex; align-items: center; gap: 8px;
          border: 0.5px solid var(--green-border);
          border-radius: 100px; padding: 7px 16px; margin-bottom: 24px;
        }
        .sc-status-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--green); }
        .sc-status-text {
          font-family: var(--sans); font-size: 10px; letter-spacing: 0.25em;
          text-transform: uppercase; color: var(--green);
        }
        .sc-title {
          font-family: var(--serif); font-size: clamp(44px, 6vw, 64px);
          font-weight: 300; line-height: 1; letter-spacing: -0.02em; color: #fff;
          margin-bottom: 24px;
        }
        .sc-title em { color: var(--gold); font-style: italic; }
        .sc-desc {
          font-family: var(--sans); font-size: 15px; font-weight: 300;
          color: var(--text-muted); line-height: 1.85; max-width: 480px; margin: 0 auto;
        }

        /* Divider */
        .sc-divider {
          width: 100%; height: 0.5px;
          background: linear-gradient(90deg, transparent, var(--border), transparent);
          margin: 0 0 40px;
        }

        /* Info cards */
        .sc-info-grid {
          display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px;
          margin-bottom: 16px;
        }
        .sc-info-card {
          background: var(--ink);
          border: 0.5px solid var(--border-subtle);
          border-radius: 22px; padding: 26px 24px;
          transition: border-color 0.2s;
        }
        .sc-info-card:hover { border-color: var(--border); }
        .sc-info-icon {
          width: 44px; height: 44px; border-radius: 14px;
          display: flex; align-items: center; justify-content: center;
          font-size: 16px; margin-bottom: 20px;
        }
        .sc-info-icon.green { background: var(--green-dim); color: var(--green); }
        .sc-info-icon.gold { background: var(--gold-dim); color: var(--gold); }
        .sc-info-icon.pink { background: var(--pink-dim); color: var(--pink); }
        .sc-info-label {
          font-family: var(--sans); font-size: 10px; letter-spacing: 0.2em;
          text-transform: uppercase; color: var(--text-dim); margin-bottom: 8px;
        }
        .sc-info-value {
          font-family: var(--serif); font-size: 26px; font-weight: 400; color: #fff;
        }
        .sc-info-value.green { color: var(--green); }
        .sc-info-value.gold { color: var(--gold); }
        .sc-info-value.pink { color: var(--pink); }

        /* Note */
        .sc-note {
          background: var(--ink);
          border: 0.5px solid var(--border-subtle);
          border-radius: 18px; padding: 24px 28px;
          margin-bottom: 40px;
        }
        .sc-note-text {
          font-family: var(--sans); font-size: 14px; font-weight: 300;
          color: var(--text-muted); line-height: 1.85; text-align: center;
        }

        /* Buttons */
        .sc-btn-row {
          display: flex; align-items: center; justify-content: center; gap: 12px;
        }
        .sc-btn-primary {
          display: inline-flex; align-items: center; gap: 10px;
          font-family: var(--sans); font-size: 12px; font-weight: 500;
          letter-spacing: 0.15em; text-transform: uppercase;
          color: var(--ink); background: var(--gold);
          border: none; padding: 16px 32px; border-radius: 100px;
          cursor: pointer; transition: opacity 0.2s, transform 0.2s;
        }
        .sc-btn-primary:hover { opacity: 0.88; transform: translateY(-1px); }
        .sc-btn-secondary {
          display: inline-flex; align-items: center; gap: 10px;
          font-family: var(--sans); font-size: 12px; font-weight: 400;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: var(--text-muted); background: transparent;
          border: 0.5px solid var(--border-subtle);
          padding: 16px 32px; border-radius: 100px;
          cursor: pointer; transition: border-color 0.2s, color 0.2s, transform 0.2s;
        }
        .sc-btn-secondary:hover { border-color: var(--border); color: #fff; transform: translateY(-1px); }
      `}</style>

      <div className="sc-root">
        <div className="sc-orb-1" />
        <div className="sc-orb-2" />
        <div className="sc-grain" />

        <div className="sc-card">

          {/* Check icon */}
          <div className="sc-icon-wrap">
            <div className="sc-icon-outer">
              <div className="sc-icon-ring" />
              <div className="sc-icon-ring-2" />
              <FaCheck className="sc-check" />
            </div>
          </div>

          {/* Header */}
          <div className="sc-header">
            <div className="sc-status-label">
              <div className="sc-status-dot" />
              <span className="sc-status-text">Payment Success</span>
            </div>
            <h1 className="sc-title">
              Booking <em>Confirmed</em>
            </h1>
            <p className="sc-desc">
              Terima kasih telah mempercayakan penampilanmu bersama UrbanTrim.
              Booking kamu berhasil dikonfirmasi dan kami siap memberikan pengalaman grooming terbaik.
            </p>
          </div>

          <div className="sc-divider" />

          {/* Info cards */}
          <div className="sc-info-grid">
            <div className="sc-info-card">
              <div className="sc-info-icon green"><FaWallet /></div>
              <div className="sc-info-label">Status</div>
              <div className="sc-info-value green">Paid</div>
            </div>
            <div className="sc-info-card">
              <div className="sc-info-icon gold"><FaClipboardCheck /></div>
              <div className="sc-info-label">Booking</div>
              <div className="sc-info-value gold">Success</div>
            </div>
            <div className="sc-info-card">
              <div className="sc-info-icon pink"><FaHeart /></div>
              <div className="sc-info-label">UrbanTrim</div>
              <div className="sc-info-value pink">Thanks!</div>
            </div>
          </div>

          {/* Note */}
          <div className="sc-note">
            <p className="sc-note-text">
              Kami tidak sabar menyambut kedatanganmu dan memberikan layanan terbaik untukmu di UrbanTrim.
            </p>
          </div>

          {/* Buttons */}
          <div className="sc-btn-row">
            <button className="sc-btn-secondary" onClick={() => navigate("/dashboard")}>
              Dashboard <FaArrowRight style={{ fontSize: 11 }} />
            </button>
            <button className="sc-btn-primary" onClick={() => navigate("/history")}>
              Lihat Booking Saya <FaHistory style={{ fontSize: 11 }} />
            </button>
          </div>

        </div>
      </div>
    </>
  )
}