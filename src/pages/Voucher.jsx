import { useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  FaTicketAlt,
  FaArrowRight,
  FaCheck
} from "react-icons/fa"

import logo from "../assets/logo.png"

function Voucher() {

  const navigate = useNavigate()

  const [voucher, setVoucher] = useState("")
  const [selectedPromo, setSelectedPromo] = useState("DISC20")

  const promos = [
    {
      code: "DISC20",
      title: "Diskon 20%",
      desc: "Potongan 20% untuk semua layanan grooming premium.",
      discount: "20%"
    },
    {
      code: "FRESH10",
      title: "Fresh Member",
      desc: "Diskon spesial pelanggan baru UrbanTrim.",
      discount: "10%"
    },
    {
      code: "WEEKEND25",
      title: "Weekend Promo",
      desc: "Promo booking weekend lebih hemat.",
      discount: "25%"
    }
  ]

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-hidden relative">

      {/* Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-yellow-500/10 blur-[180px] rounded-full"></div>

      {/* Navbar */}
      <nav className="flex items-center justify-between px-16 py-6 border-b border-white/10 bg-black/40 backdrop-blur-xl">

        {/* Logo */}
        <img
          src={logo}
          alt="UrbanTrim"
          className="w-20 rounded-xl cursor-pointer"
          onClick={() => navigate("/dashboard")}
        />

        {/* Menu */}
        <div className="flex items-center gap-10 text-[15px] text-gray-300">

          <button
            onClick={() => navigate("/dashboard")}
            className="hover:text-yellow-400 transition"
          >
            Beranda
          </button>

          <button className="text-yellow-400 border-b border-yellow-400 pb-1">
            Services
          </button>

          <button className="hover:text-yellow-400 transition">
            Riwayat
          </button>

          <button className="hover:text-yellow-400 transition">
            Profil
          </button>

        </div>

      </nav>

      {/* Content */}
      <div className="max-w-[1350px] mx-auto px-10 py-12">

        {/* Header */}
        <div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 border border-yellow-400/20 bg-yellow-400/5 px-4 py-2 rounded-full">

            <div className="w-2 h-2 rounded-full bg-yellow-400"></div>

            <p className="text-yellow-300 tracking-[3px] uppercase text-[11px]">
              Voucher Promo
            </p>

          </div>

          {/* Title */}
          <h1 className="text-6xl font-bold mt-6 leading-tight">

            <span className="text-white">
              Gunakan
            </span>

            <span className="text-yellow-400">
              {" "}Voucher
            </span>

          </h1>

          {/* Desc */}
          <p className="text-gray-400 text-lg leading-8 mt-5 max-w-2xl">
            Gunakan voucher promo untuk mendapatkan potongan harga layanan premium UrbanTrim.
          </p>

        </div>

        {/* Voucher Input */}
        <div className="mt-10 bg-[#0d0d0d] border border-white/10 rounded-[32px] p-8 shadow-2xl">

          <div className="flex items-center gap-4">

            <div className="w-14 h-14 rounded-2xl bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center text-yellow-400 text-xl">

              <FaTicketAlt />

            </div>

            <div>

              <h2 className="text-3xl font-semibold">
                Kode Voucher
              </h2>

              <p className="text-gray-500 mt-1">
                Masukkan kode promo jika kamu memilikinya.
              </p>

            </div>

          </div>

          {/* Input */}
          <div className="flex gap-4 mt-8">

            <input
              type="text"
              value={voucher}
              onChange={(e) => setVoucher(e.target.value)}
              placeholder="Masukkan kode voucher..."
              className="
                flex-1
                h-16
                px-6
                rounded-2xl
                bg-[#151515]
                border border-white/10
                outline-none
                text-lg
                placeholder:text-gray-500
                focus:border-yellow-400/30
              "
            />

            <button
              className="
                px-8
                rounded-2xl
                bg-yellow-400
                text-black
                font-semibold
                hover:scale-[1.02]
                transition
              "
            >
              Gunakan
            </button>

          </div>

        </div>

        {/* Promo List */}
        <div className="grid grid-cols-3 gap-6 mt-8">

          {promos.map((promo) => (

            <button
              key={promo.code}
              onClick={() => setSelectedPromo(promo.code)}
              className={`
                relative
                text-left
                p-7
                rounded-[28px]
                border
                transition-all
                duration-300
                
                ${
                  selectedPromo === promo.code
                    ? "border-yellow-400 bg-yellow-400/5"
                    : "border-white/10 bg-[#0d0d0d] hover:border-yellow-400/20"
                }
              `}
            >

              {/* Check */}
              {
                selectedPromo === promo.code && (
                  <div className="absolute top-5 right-5 w-8 h-8 rounded-full bg-yellow-400 text-black flex items-center justify-center text-sm">

                    <FaCheck />

                  </div>
                )
              }

              {/* Discount */}
              <h2 className="text-5xl font-bold text-yellow-400">
                {promo.discount}
              </h2>

              {/* Title */}
              <h3 className="text-2xl font-semibold mt-5">
                {promo.title}
              </h3>

              {/* Desc */}
              <p className="text-gray-400 leading-7 mt-4">
                {promo.desc}
              </p>

              {/* Code */}
              <div className="mt-6 inline-flex px-4 py-2 rounded-xl bg-[#151515] border border-white/10 text-yellow-400 tracking-[2px] text-sm">

                {promo.code}

              </div>

            </button>

          ))}

        </div>

        {/* Bottom */}
        <div className="mt-8 bg-[#0d0d0d] border border-white/10 rounded-[32px] p-6 flex items-center justify-between">

          {/* Selected */}
          <div>

            <p className="text-gray-500 text-sm">
              Voucher Dipilih
            </p>

            <h2 className="text-3xl font-semibold text-yellow-400 mt-1">
              {selectedPromo}
            </h2>

          </div>

          {/* Button */}
          <button
            onClick={() => navigate("/payment")}
            className="
              bg-yellow-400
              text-black
              px-8
              py-4
              rounded-2xl
              font-semibold
              flex
              items-center
              gap-3
              hover:scale-[1.02]
              transition
            "
          >

            Lanjut Pembayaran

            <FaArrowRight />

          </button>

        </div>

      </div>

    </div>
  )
}

export default Voucher