import { useState } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import Calendar from "react-calendar"
import "react-calendar/dist/Calendar.css"

import {
  FaClock,
  FaCalendarAlt,
} from "react-icons/fa"

import logo from "../assets/logo.png"

function Schedule() {

  const navigate = useNavigate()
  const location = useLocation()

  const {
    service,
    stylist,
  } = location.state || {}

  const [selectedDate, setSelectedDate] = useState(new Date())
  const [selectedTime, setSelectedTime] = useState("14:00")

  const times = [
    "10:00",
    "11:00",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
    "19:00",
  ]

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-hidden relative">

      {/* Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-yellow-500/10 blur-[180px] rounded-full"></div>

      {/* Navbar */}
      <nav className="flex items-center justify-between px-16 py-6 border-b border-white/10 bg-black/40 backdrop-blur-xl">

        {/* Logo */}
        <div
          onClick={() => navigate("/dashboard")}
          className="cursor-pointer"
        >

          <img
            src={logo}
            alt="UrbanTrim"
            className="w-20 rounded-xl"
          />

        </div>

      </nav>

      {/* Content */}
      <div className="max-w-[1400px] mx-auto px-10 py-12">

        {/* Header */}
        <div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 border border-yellow-400/20 bg-yellow-400/5 px-4 py-2 rounded-full">

            <div className="w-2 h-2 rounded-full bg-yellow-400"></div>

            <p className="text-yellow-300 tracking-[3px] uppercase text-[11px]">
              Booking Schedule
            </p>

          </div>

          {/* Title */}
          <h1 className="text-6xl font-bold mt-6 leading-tight">

            <span className="text-white">
              Pilih
            </span>

            <span className="text-yellow-400">
              {" "}Jadwal
            </span>

          </h1>

          {/* Desc */}
          <p className="text-gray-400 text-lg leading-8 mt-5 max-w-xl">
            Tentukan tanggal dan waktu terbaik untuk booking layanan favoritmu.
          </p>

          {/* Info */}
          <div className="flex gap-4 mt-8">

            <div className="px-5 py-3 rounded-2xl border border-yellow-400/20 bg-yellow-400/5">

              <p className="text-gray-400 text-sm">
                Layanan
              </p>

              <h3 className="text-yellow-400 font-semibold mt-1">
                {service}
              </h3>

            </div>

            <div className="px-5 py-3 rounded-2xl border border-yellow-400/20 bg-yellow-400/5">

              <p className="text-gray-400 text-sm">
                Stylist
              </p>

              <h3 className="text-yellow-400 font-semibold mt-1">
                {stylist}
              </h3>

            </div>

          </div>

          {/* Line */}
          <div className="flex items-center gap-3 mt-8">

            <div className="w-14 h-[2px] bg-yellow-400"></div>

            <div className="w-2 h-2 rounded-full bg-yellow-400"></div>

            <div className="w-10 h-[2px] bg-white/10"></div>

          </div>

        </div>

        {/* Calendar */}
        <div className="mt-10 bg-[#0d0d0d] border border-white/10 rounded-[34px] p-8 shadow-[0_0_40px_rgba(0,0,0,0.45)]">

          <Calendar
            onChange={setSelectedDate}
            value={selectedDate}
            className="urban-calendar"
            next2Label={null}
            prev2Label={null}
            showNeighboringMonth={true}
          />

        </div>

        {/* Time */}
        <div className="mt-6 bg-[#0d0d0d] border border-white/10 rounded-[34px] p-7 shadow-[0_0_40px_rgba(0,0,0,0.45)]">

          {/* Header */}
          <div className="flex items-center gap-4">

            <div className="w-12 h-12 rounded-2xl bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center text-yellow-400">

              <FaClock />

            </div>

            <div>

              <h2 className="text-[28px] font-semibold">
                Pilih Waktu
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                Pilih jam booking yang tersedia.
              </p>

            </div>

          </div>

          {/* Times */}
          <div
            className="grid gap-4 mt-7"
            style={{
              gridTemplateColumns: "repeat(5, minmax(0, 1fr))"
            }}
          >

            {times.map((time) => (

              <button
                key={time}
                onClick={() => setSelectedTime(time)}
                className={`h-[58px] rounded-2xl text-lg transition-all duration-300
                
                  ${
                    selectedTime === time
                      ? "bg-yellow-400 text-black font-semibold shadow-[0_0_25px_rgba(250,204,21,0.35)] scale-[1.02]"
                      : "bg-[#151515] border border-white/10 hover:border-yellow-400/20 hover:bg-[#1a1a1a]"
                  }
                `}
              >

                {time}

              </button>

            ))}

          </div>

        </div>

        {/* Bottom */}
        <div className="mt-6 bg-[#0d0d0d] border border-white/10 rounded-[34px] p-6 flex items-center justify-between shadow-[0_0_40px_rgba(0,0,0,0.45)]">

          {/* Selected */}
          <div className="flex items-center gap-4">

            <div className="w-12 h-12 rounded-2xl bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center text-yellow-400">

              <FaCalendarAlt />

            </div>

            <div>

              <p className="text-gray-500 text-sm">
                Jadwal Dipilih
              </p>

              <h3 className="text-2xl font-semibold text-yellow-400 mt-1">

                {selectedDate.toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}

                {" • "}

                {selectedTime}

              </h3>

            </div>

          </div>

          {/* Button */}
          <button
            onClick={() =>
              navigate("/payment", {
  state: {
    service,
    stylist,
    date: selectedDate.toISOString().split("T")[0],
    time: selectedTime,
  },
})
            }
            className="bg-yellow-400 text-black px-9 py-4 rounded-2xl text-base font-semibold hover:scale-[1.03] transition-all duration-300 flex items-center gap-3 shadow-[0_0_25px_rgba(250,204,21,0.25)]"
          >

            Lanjutkan

          </button>

        </div>

      </div>

    </div>
  )
}

export default Schedule