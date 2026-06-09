import { useEffect, useState } from "react"
import axios from "axios"

export default function AdminDashboard() {
  const [bookings, setBookings] = useState([])
  const [topStylist, setTopStylist] = useState(null)
  const [stylistStats, setStylistStats] = useState([])
  const [bookingPerDay, setBookingPerDay] = useState([])

  useEffect(() => { fetchBookings() }, [])

  const fetchBookings = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/bookings")
      setBookings(res.data.bookings || [])
      setBookingPerDay(res.data.bookingPerDay || [])
      setTopStylist(res.data.topStylist || null)
      setStylistStats(res.data.stylistStats || [])
    } catch (error) {
      console.error(error)
    }
  }

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`http://127.0.0.1:8000/api/bookings/${id}/status`, { status })
      fetchBookings()
    } catch (error) {
      console.error(error)
    }
  }

  const totalBooking = bookings.length
  const pendingBooking = bookings.filter(item => item.status === "pending").length
  const completedBooking = bookings.filter(item => item.status === "completed").length
  const totalRevenue = bookings.reduce((sum, item) => sum + Number(item.total_price || 0), 0)

  const statusConfig = {
    pending:   { color: "#C9A84C", bg: "rgba(201,168,76,0.10)",  border: "rgba(201,168,76,0.25)" },
    confirmed: { color: "#6B9EE8", bg: "rgba(107,158,232,0.10)", border: "rgba(107,158,232,0.25)" },
    completed: { color: "#4AC58C", bg: "rgba(74,197,140,0.10)",  border: "rgba(74,197,140,0.25)" },
    cancelled: { color: "#E87D7D", bg: "rgba(232,125,125,0.10)", border: "rgba(232,125,125,0.25)" },
  }

  const getStatusStyle = (status) =>
    statusConfig[status] || { color: "rgba(255,255,255,0.45)", bg: "rgba(255,255,255,0.05)", border: "rgba(255,255,255,0.1)" }

  const maxStylistBookings = stylistStats.length > 0
    ? Math.max(...stylistStats.map(s => s.total))
    : 1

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
          --blue: #6B9EE8;
          --red: #E87D7D;
          --serif: 'Cormorant Garamond', Georgia, serif;
          --sans: 'DM Sans', sans-serif;
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .ad-root {
          min-height: 100vh;
          background: var(--ink);
          color: #fff;
          font-family: var(--sans);
          position: relative; overflow-x: hidden;
        }

        .ad-orb-1 {
          position: fixed; border-radius: 50%; pointer-events: none;
          filter: blur(130px); z-index: 0;
          width: 600px; height: 600px;
          background: rgba(201,168,76,0.04);
          top: -200px; right: -100px;
        }
        .ad-orb-2 {
          position: fixed; border-radius: 50%; pointer-events: none;
          filter: blur(120px); z-index: 0;
          width: 400px; height: 400px;
          background: rgba(201,168,76,0.03);
          bottom: 0; left: -100px;
        }
        .ad-grain {
          position: fixed; inset: 0; z-index: 1; pointer-events: none; opacity: 0.025;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
          background-size: 200px;
        }

        /* ── Topbar ── */
        .ad-topbar {
          position: sticky; top: 0; z-index: 100;
          height: 72px;
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 48px;
          background: rgba(8,7,5,0.88);
          backdrop-filter: blur(24px) saturate(180%);
          border-bottom: 0.5px solid var(--border);
        }
        .ad-topbar-brand {
          display: flex; align-items: center; gap: 14px;
        }
        .ad-topbar-logo-wrap {
          width: 36px; height: 36px; border-radius: 10px;
          background: var(--gold-dim); border: 0.5px solid var(--border);
          display: flex; align-items: center; justify-content: center;
        }
        .ad-topbar-logo-text {
          font-family: var(--serif); font-size: 16px; font-weight: 500; color: var(--gold);
        }
        .ad-topbar-brand-name {
          font-family: var(--serif); font-size: 20px; font-weight: 400; color: #fff;
        }
        .ad-topbar-brand-name span { color: var(--gold); font-style: italic; }
        .ad-topbar-badge {
          font-family: var(--sans); font-size: 10px; letter-spacing: 0.2em;
          text-transform: uppercase; color: var(--text-dim);
          border: 0.5px solid var(--border-subtle); border-radius: 100px;
          padding: 6px 14px;
        }

        /* ── Page wrapper ── */
        .ad-page { position: relative; z-index: 2; padding: 56px 48px 80px; }

        /* ── Hero ── */
        .ad-hero { margin-bottom: 48px; display: flex; align-items: flex-end; justify-content: space-between; }
        .ad-hero-label {
          font-family: var(--sans); font-size: 10px; letter-spacing: 0.3em;
          text-transform: uppercase; color: var(--gold); margin-bottom: 14px;
          display: flex; align-items: center; gap: 10px;
        }
        .ad-hero-label::before { content: ''; display: block; width: 20px; height: 0.5px; background: var(--gold); }
        .ad-hero-title {
          font-family: var(--serif); font-size: clamp(44px, 5vw, 64px);
          font-weight: 300; line-height: 1; letter-spacing: -0.02em; color: #fff;
        }
        .ad-hero-title em { color: var(--gold); font-style: italic; }
        .ad-hero-sub {
          font-family: var(--sans); font-size: 14px; font-weight: 300;
          color: var(--text-muted); margin-top: 12px;
        }
        .ad-refresh-btn {
          font-family: var(--sans); font-size: 11px; letter-spacing: 0.15em;
          text-transform: uppercase; color: var(--text-muted);
          background: transparent; border: 0.5px solid var(--border-subtle);
          padding: 10px 20px; border-radius: 100px; cursor: pointer;
          transition: border-color 0.2s, color 0.2s;
        }
        .ad-refresh-btn:hover { border-color: var(--border); color: #fff; }

        /* ── Stats row ── */
        .ad-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-bottom: 14px; }
        .ad-stat {
          background: var(--surface2);
          border: 0.5px solid var(--border-subtle);
          border-radius: 24px; padding: 28px 28px;
          position: relative; overflow: hidden;
          transition: border-color 0.2s, transform 0.2s;
        }
        .ad-stat:hover { border-color: var(--border); transform: translateY(-2px); }
        .ad-stat::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
          background: linear-gradient(90deg, transparent, var(--gold-light), transparent);
          opacity: 0.35;
        }
        .ad-stat-label {
          font-family: var(--sans); font-size: 10px; letter-spacing: 0.2em;
          text-transform: uppercase; color: var(--text-dim); margin-bottom: 14px;
          display: flex; align-items: center; gap: 8px;
        }
        .ad-stat-label::before { content: ''; display: block; width: 12px; height: 0.5px; background: var(--gold); opacity: 0.5; }
        .ad-stat-value {
          font-family: var(--serif); font-size: 44px; font-weight: 300;
          line-height: 1; letter-spacing: -0.02em;
        }
        .ad-stat-value.gold { color: var(--gold); }
        .ad-stat-value.green { color: var(--green); }
        .ad-stat-value.revenue { font-size: 28px; color: var(--gold); }
        .ad-stat-sub { font-family: var(--sans); font-size: 11px; color: var(--text-dim); margin-top: 6px; }

        /* ── Middle row: stylist stats ── */
        .ad-mid { margin-bottom: 14px; }
        .ad-stylist-card {
          background: var(--surface2);
          border: 0.5px solid var(--border-subtle);
          border-radius: 24px; padding: 32px 36px;
          position: relative; overflow: hidden;
        }
        .ad-stylist-card::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
          background: linear-gradient(90deg, transparent, var(--gold-light), transparent);
          opacity: 0.35;
        }
        .ad-card-title {
          font-family: var(--serif); font-size: 22px; font-weight: 400;
          color: #fff; margin-bottom: 28px;
        }
        .ad-card-title em { color: var(--gold); font-style: italic; }

        .ad-stylist-row { margin-bottom: 20px; }
        .ad-stylist-row:last-child { margin-bottom: 0; }
        .ad-stylist-meta {
          display: flex; justify-content: space-between; align-items: center;
          margin-bottom: 8px;
        }
        .ad-stylist-name {
          font-family: var(--sans); font-size: 13px; font-weight: 400; color: #fff;
        }
        .ad-stylist-count {
          font-family: var(--serif); font-size: 16px; font-weight: 400; color: var(--gold);
        }
        .ad-bar-track {
          width: 100%; height: 3px; background: var(--border-subtle);
          border-radius: 100px; overflow: hidden;
        }
        .ad-bar-fill {
          height: 100%; border-radius: 100px;
          background: linear-gradient(90deg, var(--gold), var(--gold-light));
          transition: width 0.6s ease;
        }

        /* ── Divider ── */
        .ad-divider {
          width: 100%; height: 0.5px;
          background: linear-gradient(90deg, transparent, var(--border), transparent);
          margin: 40px 0;
        }

        /* ── Table section ── */
        .ad-table-wrap {
          background: var(--surface2);
          border: 0.5px solid var(--border-subtle);
          border-radius: 24px; overflow: hidden;
          position: relative;
        }
        .ad-table-wrap::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
          background: linear-gradient(90deg, transparent, var(--gold-light), transparent);
          opacity: 0.35; z-index: 1;
        }
        .ad-table-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 28px 36px 24px;
          border-bottom: 0.5px solid var(--border-subtle);
        }
        .ad-table-title {
          font-family: var(--serif); font-size: 22px; font-weight: 400; color: #fff;
        }
        .ad-table-title em { color: var(--gold); font-style: italic; }
        .ad-table-count {
          font-family: var(--sans); font-size: 11px; letter-spacing: 0.15em;
          text-transform: uppercase; color: var(--text-dim);
          border: 0.5px solid var(--border-subtle); border-radius: 100px;
          padding: 6px 14px;
        }

        table { width: 100%; border-collapse: collapse; }
        thead tr {
          border-bottom: 0.5px solid var(--border-subtle);
        }
        thead th {
          font-family: var(--sans); font-size: 10px; font-weight: 400;
          letter-spacing: 0.2em; text-transform: uppercase; color: var(--text-dim);
          text-align: left; padding: 16px 36px; white-space: nowrap;
        }
        tbody tr {
          border-bottom: 0.5px solid var(--border-subtle);
          transition: background 0.15s;
        }
        tbody tr:last-child { border-bottom: none; }
        tbody tr:hover { background: rgba(255,255,255,0.02); }
        tbody td {
          font-family: var(--sans); font-size: 13px; font-weight: 300;
          color: rgba(255,255,255,0.75); padding: 18px 36px;
          vertical-align: middle;
        }
        td.td-id {
          font-family: var(--serif); font-size: 15px; color: var(--gold);
        }
        td.td-bold {
          font-weight: 400; color: #fff;
        }
        td.td-upper { text-transform: uppercase; }

        .ad-status-pill {
          display: inline-flex; align-items: center; gap: 6px;
          font-family: var(--sans); font-size: 10px; letter-spacing: 0.12em;
          text-transform: uppercase; font-weight: 400;
          padding: 6px 12px; border-radius: 100px; border-width: 0.5px; border-style: solid;
          white-space: nowrap;
        }
        .ad-status-dot { width: 5px; height: 5px; border-radius: 50%; flex-shrink: 0; }

        .ad-action-btns { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
        .ad-btn-action {
          font-family: var(--sans); font-size: 9px; font-weight: 500;
          letter-spacing: 0.12em; text-transform: uppercase;
          padding: 6px 12px; border-radius: 100px; border-width: 0.5px; border-style: solid;
          cursor: pointer; transition: opacity 0.15s, transform 0.15s; white-space: nowrap;
        }
        .ad-btn-action:hover { opacity: 0.78; transform: translateY(-1px); }
        .ad-btn-confirm {
          color: var(--blue); background: rgba(107,158,232,0.08);
          border-color: rgba(107,158,232,0.25);
        }
        .ad-btn-complete {
          color: var(--green); background: rgba(74,197,140,0.08);
          border-color: rgba(74,197,140,0.25);
        }
        .ad-btn-cancel {
          color: var(--red); background: rgba(232,125,125,0.08);
          border-color: rgba(232,125,125,0.25);
        }
      `}</style>

      <div className="ad-root">
        <div className="ad-orb-1" />
        <div className="ad-orb-2" />
        <div className="ad-grain" />

        {/* Topbar */}
        <div className="ad-topbar">
          <div className="ad-topbar-brand">
            <div className="ad-topbar-logo-wrap">
              <span className="ad-topbar-logo-text">U</span>
            </div>
            <span className="ad-topbar-brand-name">Urban<span>Trim</span></span>
          </div>
          <div className="ad-topbar-badge">Admin Panel</div>
        </div>

        <div className="ad-page">

          {/* Hero */}
          <div className="ad-hero">
            <div>
              <div className="ad-hero-label">Control Panel</div>
              <h1 className="ad-hero-title">Dashboard <em>Admin</em></h1>
              <p className="ad-hero-sub">Kelola seluruh booking pelanggan UrbanTrim</p>
            </div>
            <button className="ad-refresh-btn" onClick={fetchBookings}>
              Refresh Data ↻
            </button>
          </div>

          {/* Stats */}
          <div className="ad-stats">
            <div className="ad-stat">
              <div className="ad-stat-label">Total Booking</div>
              <div className="ad-stat-value gold">{totalBooking}</div>
              <div className="ad-stat-sub">semua waktu</div>
            </div>
            <div className="ad-stat">
              <div className="ad-stat-label">Pending</div>
              <div className="ad-stat-value gold">{pendingBooking}</div>
              <div className="ad-stat-sub">menunggu konfirmasi</div>
            </div>
            <div className="ad-stat">
              <div className="ad-stat-label">Completed</div>
              <div className="ad-stat-value green">{completedBooking}</div>
              <div className="ad-stat-sub">berhasil selesai</div>
            </div>
            <div className="ad-stat">
              <div className="ad-stat-label">Pendapatan</div>
              <div className="ad-stat-value revenue">Rp {totalRevenue.toLocaleString("id-ID")}</div>
              <div className="ad-stat-sub">total revenue</div>
            </div>
          </div>

          {/* Stylist stats */}
          {stylistStats.length > 0 && (
            <div className="ad-mid">
              <div className="ad-stylist-card">
                <div className="ad-card-title">Statistik <em>Stylist</em></div>
                {stylistStats.map((item) => (
                  <div key={item.stylist} className="ad-stylist-row">
                    <div className="ad-stylist-meta">
                      <span className="ad-stylist-name">{item.stylist}</span>
                      <span className="ad-stylist-count">{item.total} booking</span>
                    </div>
                    <div className="ad-bar-track">
                      <div
                        className="ad-bar-fill"
                        style={{ width: `${(item.total / maxStylistBookings) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="ad-divider" />

          {/* Booking table */}
          <div className="ad-table-wrap">
            <div className="ad-table-header">
              <div className="ad-table-title">Daftar <em>Booking</em></div>
              <div className="ad-table-count">{totalBooking} entri</div>
            </div>

            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Stylist</th>
                  <th>Layanan</th>
                  <th>Tanggal</th>
                  <th>Jam</th>
                  <th>Pembayaran</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((item) => {
                  const sc = getStatusStyle(item.status)
                  return (
                    <tr key={item.id}>
                      <td className="td-id">#{item.id}</td>
                      <td className="td-bold">{item.stylist}</td>
                      <td>{item.service}</td>
                      <td>{item.booking_date}</td>
                      <td>{item.booking_time}</td>
                      <td className="td-upper">{item.payment_method}</td>
                      <td style={{ color: "var(--gold)", fontFamily: "var(--serif)", fontSize: 15 }}>
                        Rp {Number(item.total_price || 0).toLocaleString("id-ID")}
                      </td>
                      <td>
                        <span
                          className="ad-status-pill"
                          style={{ color: sc.color, background: sc.bg, borderColor: sc.border }}
                        >
                          <span className="ad-status-dot" style={{ background: sc.color }} />
                          {item.status}
                        </span>
                      </td>
                      <td>
                        <div className="ad-action-btns">
                          <button
                            className="ad-btn-action ad-btn-confirm"
                            onClick={() => updateStatus(item.id, "confirmed")}
                          >
                            Confirm
                          </button>
                          <button
                            className="ad-btn-action ad-btn-complete"
                            onClick={() => updateStatus(item.id, "completed")}
                          >
                            Complete
                          </button>
                          <button
                            className="ad-btn-action ad-btn-cancel"
                            onClick={() => updateStatus(item.id, "cancelled")}
                          >
                            Cancel
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </>
  )
}