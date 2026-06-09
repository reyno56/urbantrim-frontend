import { useNavigate } from "react-router-dom"
import barber from "../assets/halaman_utama.png"

function LandingPage() {
  const navigate = useNavigate()

  const handleGoogleLogin = () => {
    window.location.href = "http://127.0.0.1:8000/api/auth/google"
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,600;1,300;1,600&family=Josefin+Sans:wght@200;300;400;600&family=Libre+Baskerville:ital,wght@1,400&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .lp {
          min-height: 100vh;
          font-family: 'Josefin Sans', sans-serif;
          position: relative;
          overflow: hidden;
        }

        .lp-bg {
          position: absolute; inset: 0;
          background-size: cover; background-position: center 20%;
          filter: brightness(0.75) sepia(10%);
        }

        .lp-border-top {
          position: absolute; top: 0; left: 0; right: 0; height: 2px;
          background: linear-gradient(90deg, transparent, #b8922a 40%, #e8c060 60%, transparent);
          z-index: 3;
        }

        .lp-border-left {
          position: absolute; left: 0; top: 0; bottom: 0; width: 2px;
          background: linear-gradient(180deg, transparent, #b8922a 30%, #b8922a 70%, transparent);
          z-index: 3;
        }

        .lp-content {
          position: relative; z-index: 2;
          min-height: 100vh;
          display: flex; flex-direction: column; justify-content: center;
          padding: 0 72px;
        }

        .lp-nav {
          position: absolute; top: 0; left: 0; right: 0;
          padding: 30px 72px; z-index: 3;
        }

        .lp-logo-row { display: flex; align-items: center; gap: 14px; }

        .lp-logo-mark {
          width: 36px; height: 36px;
          border: 1px solid rgba(232,192,96,0.7);
          display: flex; align-items: center; justify-content: center;
          background: rgba(0,0,0,0.25);
        }

        .lp-logo-name {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 20px; font-weight: 400;
          color: #fff; letter-spacing: 5px; text-transform: uppercase;
          text-shadow: 0 1px 8px rgba(0,0,0,0.6);
        }

        .lp-logo-sub {
          font-size: 8px; letter-spacing: 4px; color: #e8c060;
          text-transform: uppercase; font-weight: 200; margin-top: 2px;
          text-shadow: 0 1px 4px rgba(0,0,0,0.5);
        }

        .lp-hero { max-width: 560px; }

        .lp-eyebrow { display: flex; align-items: center; gap: 14px; margin-bottom: 30px; }
        .lp-eyebrow-line { width: 36px; height: 1px; background: #e8c060; }
        .lp-eyebrow-text {
          font-size: 9px; letter-spacing: 5px; color: #e8c060;
          text-transform: uppercase; font-weight: 300;
          text-shadow: 0 1px 6px rgba(0,0,0,0.5);
        }

        .lp-h1 {
          font-family: 'Cormorant Garamond', serif;
          font-size: 72px; font-weight: 300;
          line-height: 1.05; color: #fff;
          display: block; letter-spacing: 2px;
          text-shadow: 0 2px 20px rgba(0,0,0,0.55);
        }

        .lp-h1-em {
          font-family: 'Cormorant Garamond', serif;
          font-size: 72px; font-weight: 600; font-style: italic;
          line-height: 1.05; color: #e8c060;
          display: block;
          text-shadow: 0 2px 20px rgba(0,0,0,0.5);
        }

        .lp-h1-ghost {
          font-family: 'Josefin Sans', sans-serif;
          font-size: 28px; font-weight: 200;
          line-height: 1.3; color: rgba(255,255,255,0.3);
          display: block; letter-spacing: 16px;
          text-transform: uppercase;
          margin-bottom: 34px;
          text-shadow: 0 1px 8px rgba(0,0,0,0.4);
        }

        .lp-desc {
          font-size: 12px; line-height: 2.3; color: rgba(255,255,255,0.8);
          font-weight: 300; letter-spacing: 1.5px; margin-bottom: 44px;
          text-shadow: 0 1px 8px rgba(0,0,0,0.5);
        }

        .lp-btns { display: flex; flex-direction: column; gap: 12px; }

        .lp-btn-google {
          display: inline-flex; align-items: center;
          background: #d4a83a; border: none; width: 272px; cursor: pointer;
          overflow: hidden; transition: all 0.22s;
          font-family: 'Josefin Sans', sans-serif;
        }
        .lp-btn-google:hover { background: #c49830; transform: translateY(-1px); }

        .lp-btn-g-icon {
          width: 46px; height: 46px; background: #fff;
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
          border-right: 1px solid rgba(212,168,58,0.3);
        }

        .lp-btn-g-label {
          flex: 1; text-align: center; font-size: 11px;
          letter-spacing: 2px; color: #1a1408; font-weight: 600;
          text-transform: uppercase;
        }

        .lp-btn-outline {
          display: inline-flex; align-items: center;
          background: rgba(255,255,255,0.08); width: 272px; cursor: pointer;
          border: 1px solid rgba(232,192,96,0.55);
          overflow: hidden; transition: all 0.22s;
          font-family: 'Josefin Sans', sans-serif;
          backdrop-filter: blur(4px);
        }
        .lp-btn-outline:hover { border-color: #e8c060; transform: translateY(-1px); background: rgba(232,192,96,0.12); }

        .lp-btn-o-icon {
          width: 46px; height: 46px;
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
          border-right: 1px solid rgba(232,192,96,0.25);
        }

        .lp-btn-o-label {
          flex: 1; text-align: center; font-size: 11px;
          letter-spacing: 2px; color: #fff;
          font-weight: 300; text-transform: uppercase;
        }

        .lp-footer {
          position: absolute; bottom: 0; left: 0; right: 0;
          padding: 18px 72px 26px; z-index: 3;
          border-top: 1px solid rgba(232,192,96,0.2);
          display: flex; align-items: center; justify-content: space-between;
          background: rgba(0,0,0,0.15);
          backdrop-filter: blur(6px);
        }

        .lp-ticks { display: flex; gap: 24px; }

        .lp-tick {
          display: flex; align-items: center; gap: 8px;
          font-size: 8px; letter-spacing: 3px; color: rgba(255,255,255,0.45);
          text-transform: uppercase; font-weight: 200;
        }

        .lp-dot { width: 3px; height: 3px; background: #e8c060; border-radius: 50%; opacity: 0.8; }

        .lp-est {
          font-family: 'Libre Baskerville', serif;
          font-size: 12px; font-style: italic; color: rgba(232,192,96,0.7); letter-spacing: 1px;
        }
      `}</style>

      <div className="lp">
        <div className="lp-bg" style={{ backgroundImage: `url(${barber})` }} />
        <div className="lp-border-top" />
        <div className="lp-border-left" />

        <nav className="lp-nav">
          <div className="lp-logo-row">
            <div className="lp-logo-mark">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#e8c060" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/>
                <path d="M18 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/>
                <path d="M8.59 8.59 19 19"/>
                <path d="M5.41 8.59 15 19"/>
              </svg>
            </div>
            <div>
              <div className="lp-logo-name">UrbanTrim</div>
              <div className="lp-logo-sub">Premium Barbershop</div>
            </div>
          </div>
        </nav>

        <div className="lp-content">
          <div className="lp-hero">
            <div className="lp-eyebrow">
              <div className="lp-eyebrow-line" />
              <span className="lp-eyebrow-text">Medan's Finest &nbsp;·&nbsp; Est. 2026</span>
            </div>

            <span className="lp-h1">Gaya terbaik,</span>
            <span className="lp-h1">versi terbaik</span>
            <span className="lp-h1">dirimu.</span>

            <p className="lp-desc">
              Potong rambut dengan stylist profesional dan<br />
              tampil lebih percaya diri bersama UrbanTrim.
            </p>

            <div className="lp-btns">
              <button className="lp-btn-google" onClick={handleGoogleLogin}>
                <div className="lp-btn-g-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                </div>
                <span className="lp-btn-g-label">Masuk dengan Google</span>
              </button>

              <button
  className="lp-btn-outline"
  onClick={() => navigate("/login-email")}
>
  <div className="lp-btn-o-icon">
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#e8c060"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
      <circle cx="12" cy="7" r="4"/>
    </svg>
  </div>

  <span className="lp-btn-o-label">
    Masuk dengan Email
  </span>
</button>

            </div>
          </div>
        </div>

        <div className="lp-footer">
          <div className="lp-ticks">
            {["Premium Barbershop", "Expert Stylists", "Online Booking", "First Class Service"].map((t, i) => (
              <span className="lp-tick" key={i}>
                <span className="lp-dot" />{t}
              </span>
            ))}
          </div>
          <span className="lp-est">Est. 2026, Medan</span>
        </div>
      </div>
    </>
  )
}

export default LandingPage
