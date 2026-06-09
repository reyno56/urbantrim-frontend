import { useState } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import logo from "../assets/logo.png"

function Stylist() {

  const navigate = useNavigate()
  const location = useLocation()

  const { service } = location.state || {}

  const [selected, setSelected] = useState("")

  const stylists = [
    {
      name: "Raka",
      rating: "4.9",
      reviews: "120",
      exp: "6 Tahun pengalaman",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    },

    {
      name: "Dimas",
      rating: "4.8",
      reviews: "98",
      exp: "5 Tahun pengalaman",
      image:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
    },

    {
      name: "Bayu",
      rating: "4.9",
      reviews: "110",
      exp: "7 Tahun pengalaman",
      image:
        "https://images.unsplash.com/photo-1504593811423-6dd665756598",
    },

    {
      name: "Fajar",
      rating: "4.7",
      reviews: "75",
      exp: "4 Tahun pengalaman",
      image:
        "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce",
    },
  ]

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-hidden relative">

      {/* Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-yellow-500/10 blur-[180px] rounded-full"></div>

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-24 py-8 border-b border-white/10 bg-black/20 backdrop-blur-xl">

        {/* Logo */}
        <div
          onClick={() => navigate("/dashboard")}
          className="cursor-pointer"
        >

          <img
            src={logo}
            alt="UrbanTrim"
            className="w-24 rounded-2xl"
          />

        </div>

      </nav>

      {/* Hero */}
      <div className="relative z-10 px-20 pt-20 pb-14">

        {/* Badge */}
        <div className="inline-flex items-center gap-3 border border-yellow-400/20 bg-yellow-400/5 px-5 py-2 rounded-full">

          <div className="w-2 h-2 rounded-full bg-yellow-400"></div>

          <p className="text-yellow-300 tracking-[4px] uppercase text-xs">
            Premium Barber
          </p>

        </div>

        {/* Title */}
        <h1 className="text-7xl font-semibold leading-tight mt-8">

          <span className="text-white">
            Pilih
          </span>

          <span className="text-yellow-400">
            {" "}Stylist
          </span>

        </h1>

        {/* Desc */}
        <p className="text-gray-400 text-2xl leading-10 mt-8 max-w-2xl">
          Temukan barber profesional favoritmu dan nikmati pengalaman grooming premium bersama UrbanTrim.
        </p>

        {/* Service Selected */}
        <div className="mt-8 inline-flex items-center gap-3 px-5 py-3 rounded-2xl border border-yellow-400/20 bg-yellow-400/5">

          <p className="text-gray-400">
            Layanan Dipilih:
          </p>

          <p className="text-yellow-400 font-semibold">
            {service}
          </p>

        </div>

        {/* Line */}
        <div className="flex items-center gap-4 mt-10">

          <div className="w-24 h-[2px] bg-yellow-400 rounded-full"></div>

          <div className="w-3 h-3 rounded-full bg-yellow-400"></div>

          <div className="w-20 h-[2px] bg-white/10 rounded-full"></div>

        </div>

      </div>

      {/* Cards */}
      <div className="relative z-10 px-20 pb-20">

        <div className="grid grid-cols-2 gap-8">

          {stylists.map((stylist, index) => (

            <div
              key={index}
              onClick={() => {
                setSelected(stylist.name)

                navigate("/schedule", {
                  state: {
                    service,
                    stylist: stylist.name,
                  },
                })
              }}
              className={`group relative overflow-hidden rounded-[36px] border p-8 cursor-pointer transition duration-300 hover:-translate-y-1
                
                ${
                  selected === stylist.name
                    ? "border-yellow-400/40 bg-yellow-400/5"
                    : "border-white/10 bg-white/[0.03] hover:border-white/20"
                }
              `}
            >

              {/* Glow */}
              <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-yellow-400/5 blur-[100px] rounded-full"></div>

              {/* Content */}
              <div className="relative z-10 flex items-start justify-between">

                {/* Left */}
                <div className="flex items-center gap-6">

                  {/* Image */}
                  <img
                    src={stylist.image}
                    alt={stylist.name}
                    className={`w-28 h-28 rounded-3xl object-cover border-2 transition
                      
                      ${
                        selected === stylist.name
                          ? "border-yellow-400/40"
                          : "border-white/10"
                      }
                    `}
                  />

                  {/* Info */}
                  <div>

                    <h2 className="text-4xl font-semibold tracking-tight">
                      {stylist.name}
                    </h2>

                    <div className="flex items-center gap-3 mt-4">

                      <p className="text-yellow-400 text-lg">
                        ⭐ {stylist.rating}
                      </p>

                      <p className="text-gray-500 text-lg">
                        ({stylist.reviews})
                      </p>

                    </div>

                    <p className="text-gray-400 text-lg mt-4">
                      {stylist.exp}
                    </p>

                  </div>

                </div>

                {/* Select */}
                <div
                  className={`w-11 h-11 rounded-full border-2 flex items-center justify-center transition
                  
                  ${
                    selected === stylist.name
                      ? "border-yellow-400 bg-yellow-400 text-black"
                      : "border-gray-600"
                  }
                  `}
                >

                  {selected === stylist.name && "✓"}

                </div>

              </div>

              {/* Bottom */}
              <div className="mt-8 relative z-10 flex items-center justify-between">

                <div className="flex gap-3">

                  <div className="px-4 py-2 rounded-full bg-white/[0.03] border border-white/10 text-sm text-gray-300">
                    Premium Barber
                  </div>

                  <div className="px-4 py-2 rounded-full bg-yellow-400/10 border border-yellow-400/20 text-sm text-yellow-400">
                    Available
                  </div>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  )
}

export default Stylist