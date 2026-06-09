import { useNavigate, useLocation } from "react-router-dom"

import {
  FaWallet,
  FaTicketAlt,
} from "react-icons/fa"

import { useState, useEffect } from "react"
import axios from "axios"

import logo from "../assets/logo.png"
function Payment() {

  const navigate = useNavigate()
  const location = useLocation()
  const paymentMethod = "qris"
  const [selectedVoucher, setSelectedVoucher] = useState(null)
  const [qrImage, setQrImage] = useState("")
  const {
    service,
    stylist,
    date,
    time,
  } = location.state || {}

  /* Dynamic Price */
  const servicePrices = {
    Haircut: 50000,
    "Hair Wash": 30000,
    Shave: 25000,
    "Hair Color": 150000,
  }

  /* Split Service */
  const selectedServices = service
    ? service.split(" + ")
    : []

  /* Total Price */
  const subtotal = selectedServices.reduce((total, item) => {
    return total + (servicePrices[item] || 0)
  }, 0)

  /* Voucher */
  const voucherList = [
    {
      code: "BLACKCARD",
      discount: 20000,
      minPurchase: 70000,
      description: "Potongan spesial grooming premium",
    },

    {
      code: "URBANVIP",
      discount: 15000,
      minPurchase: 50000,
      description: "Voucher khusus member UrbanTrim",
    },

    {
      code: "FIRSTTRIM",
      discount: 10000,
      minPurchase: 30000,
      description: "Promo pengguna baru UrbanTrim",
    },

    {
      code: "SIGNATURE",
      discount: 50000,
      minPurchase: 250000,
      description: "Exclusive deal layanan premium",
    },
  ]

  /* Random Voucher */
  const randomVouchers = voucherList
    .sort(() => 0.5 - Math.random())
    .slice(0, 3)

  /* Discount */
  const discount =
    selectedVoucher &&
    subtotal >= selectedVoucher.minPurchase
      ? selectedVoucher.discount
      : 0

  /* Final Total */
  const total = subtotal - discount

  /* Save Booking */
  /* Save Booking */
  const saveBooking = async () => {

try {

  const currentUser =
    JSON.parse(
      localStorage.getItem("urbantrim_user")
    ) || {}

  console.log("SERVICE =", service)
  console.log("STYLIST =", stylist)
  console.log("DATE =", date)
  console.log("TIME =", time)

  await axios.post(
    "http://127.0.0.1:8000/api/bookings",
        {
  user_id: currentUser.id,

  service,
  stylist,
  booking_date: date,
  booking_time: time,
  total,
  payment_method: paymentMethod,

      }
    )

    navigate("/success")

  } catch (error) {

    console.error(error)

    alert("Gagal menyimpan booking")

  }

}
const generateQR = async () => {

  try {

    const res = await axios.post(
      "http://127.0.0.1:8000/api/payment/generate",
      {
        amount: total
      }
    )

    setQrImage(res.data.data.qr_image)

  } catch (error) {

    console.error(error)

  }

}

useEffect(() => {

  generateQR()

}, [])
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

      </nav>

      {/* Content */}
      <div className="max-w-[1400px] mx-auto px-10 py-12">

        {/* Header */}
        <div>

          <div className="inline-flex items-center gap-2 border border-yellow-400/20 bg-yellow-400/5 px-4 py-2 rounded-full">

            <div className="w-2 h-2 rounded-full bg-yellow-400"></div>

            <p className="text-yellow-300 tracking-[3px] uppercase text-[11px]">
              Payment
            </p>

          </div>

          <h1 className="text-6xl font-bold mt-6 leading-tight">

            <span className="text-white">
              Pembayaran
            </span>

            <span className="text-yellow-400">
              {" "}Booking
            </span>

          </h1>

          <p className="text-gray-400 text-lg leading-8 mt-5 max-w-2xl">
            Selesaikan pembayaran untuk mengonfirmasi booking layanan UrbanTrim.
          </p>

        </div>

        {/* Main */}
        <div className="grid grid-cols-3 gap-7 mt-10">

          {/* LEFT */}
          <div className="col-span-2 space-y-6">

            {/* Booking Detail */}
            <div className="bg-[#0d0d0d] border border-white/10 rounded-[32px] p-8">

              <h2 className="text-3xl font-semibold">
                Detail Booking
              </h2>

              <div className="mt-8 space-y-5">

                <div className="flex items-center justify-between">

                  <p className="text-gray-500">
                    Layanan
                  </p>

                  <h3 className="text-xl font-semibold text-yellow-400">
                    {service}
                  </h3>

                </div>

                <div className="flex items-center justify-between">

                  <p className="text-gray-500">
                    Stylist
                  </p>

                  <h3 className="text-xl font-semibold">
                    {stylist}
                  </h3>

                </div>

                <div className="flex items-center justify-between">

                  <p className="text-gray-500">
                    Jadwal
                  </p>

                  <h3 className="text-xl font-semibold">
                    {date} • {time}
                  </h3>

                </div>

              </div>

            </div>

            {/* Voucher */}
            <div className="bg-[#0d0d0d] border border-white/10 rounded-[32px] p-8">

              <div className="flex items-center gap-4">

                <div className="w-14 h-14 rounded-2xl bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center text-yellow-400 text-xl">

                  <FaTicketAlt />

                </div>

                <div>

                  <h2 className="text-3xl font-semibold">
                    Voucher Untukmu
                  </h2>

                  <p className="text-gray-500 mt-1">
                    Pilih voucher terbaik untuk booking hari ini.
                  </p>

                </div>

              </div>

              {/* Voucher List */}
              <div className="mt-8 grid grid-cols-1 gap-4">

                {randomVouchers.map((voucher, index) => {

                  const isValid =
                    subtotal >= voucher.minPurchase

                  const isSelected =
                    selectedVoucher?.code === voucher.code

                  return (

                    <div
                      key={index}
                      className={`
                        rounded-[28px]
                        border
                        p-6
                        transition-all

                        ${
                          isSelected
                            ? "border-yellow-400 bg-yellow-400/5"
                            : "border-white/10 bg-[#151515]"
                        }
                      `}
                    >

                      <div className="flex items-center justify-between">

                        <div>

                          <p className="text-2xl font-semibold text-yellow-400">
                            {voucher.code}
                          </p>

                          <p className="text-gray-400 mt-2">
                            {voucher.description}
                          </p>

                          <p className="text-gray-500 text-sm mt-3">
                            Min. pembelian Rp
                            {voucher.minPurchase.toLocaleString()}
                          </p>

                        </div>

                        <div className="text-right">

                          <h3 className="text-3xl font-bold">
                            Rp
                            {voucher.discount.toLocaleString()}
                          </h3>

                          <p className="text-yellow-400 text-sm mt-1">
                            OFF
                          </p>

                        </div>

                      </div>

                      <button
                        disabled={!isValid}
                        onClick={() => {
                          setSelectedVoucher(voucher)
                        }}
                        className={`
                          w-full
                          h-14
                          rounded-2xl
                          mt-6
                          font-semibold
                          transition-all

                          ${
                            isSelected
                              ? "bg-green-500 text-white"
                              : isValid
                              ? "bg-yellow-400 text-black hover:scale-[1.01]"
                              : "bg-[#222] text-gray-500 cursor-not-allowed"
                          }
                        `}
                      >

                        {isSelected
                          ? "Digunakan"
                          : isValid
                          ? "Gunakan Voucher"
                          : `Minimum Rp${voucher.minPurchase.toLocaleString()}`
                        }

                      </button>

                    </div>

                  )
                })}

              </div>

            </div>

            {/* Payment Method */}
            {/* Payment Method */}
<div className="bg-[#0d0d0d] border border-white/10 rounded-[32px] p-8">

  <h2 className="text-3xl font-semibold">
    Pembayaran QRIS
  </h2>

  <div className="mt-6 flex justify-center">

    <div className="p-6 rounded-[24px] border border-yellow-400 bg-yellow-400/5 w-60">

      <div className="w-14 h-14 rounded-2xl bg-yellow-400/10 flex items-center justify-center text-yellow-400 text-2xl mx-auto">
        <FaWallet />
      </div>

      <h3 className="text-xl font-semibold mt-5 text-center">
        QRIS
      </h3>

    </div>

  </div>

</div>
            {/* Payment Detail */}
            <div className="bg-[#0d0d0d] border border-white/10 rounded-[32px] p-8">

              {/* QRIS */}
              {paymentMethod === "qris" && (

                <div>

                  <h2 className="text-3xl font-semibold">
                    Pembayaran QRIS
                  </h2>

                  <p className="text-gray-400 mt-3">
                    Scan QRIS berikut untuk menyelesaikan pembayaran.
                  </p>

                  <div className="mt-8 flex justify-center">

                    <img
                      src={qrImage}
                      alt="QRIS"
                      className="w-72 rounded-[28px] border border-white/10"
                    />

                  </div>

                  <p className="text-center text-gray-500 mt-6">
                    Total pembayaran:
                  </p>

                  <h3 className="text-center text-4xl font-bold text-yellow-400 mt-2">
                    Rp{total.toLocaleString()}
                  </h3>

                  <button
                    onClick={saveBooking}
                    className="
                      w-full
                      h-16
                      rounded-2xl
                      bg-yellow-400
                      text-black
                      font-semibold
                      text-lg
                      mt-8
                      hover:scale-[1.02]
                      transition
                    "
                  >
                    Saya Sudah Bayar
                  </button>

                </div>

              )}
          
            </div>

          </div>

          {/* RIGHT */}
          <div>

            <div className="bg-[#0d0d0d] border border-white/10 rounded-[32px] p-8 sticky top-10">

              <h2 className="text-3xl font-semibold">
                Ringkasan
              </h2>

              <div className="space-y-5 mt-8">

                <div className="flex items-center justify-between">

                  <p className="text-gray-500">
                    Subtotal
                  </p>

                  <h3 className="text-xl">
                    Rp{subtotal.toLocaleString()}
                  </h3>

                </div>

                <div className="flex items-center justify-between">

                  <p className="text-gray-500">
                    Diskon
                  </p>

                  <h3 className="text-xl text-yellow-400">
                    - Rp{discount.toLocaleString()}
                  </h3>

                </div>

              </div>

              <div className="h-[1px] bg-white/10 my-7"></div>

              <div className="flex items-center justify-between">

                <h3 className="text-2xl font-semibold">
                  Total
                </h3>

                <h2 className="text-4xl font-bold text-yellow-400">
                  Rp{total.toLocaleString()}
                </h2>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Payment