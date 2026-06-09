import { useNavigate, useLocation } from "react-router-dom"

function BottomNavbar() {

  const navigate = useNavigate()
  const location = useLocation()

  const menus = [

    {
      name: "Beranda",
      path: "/dashboard",
    },

    {
      name: "Services",
      path: "/services",
    },

    {
      name: "Riwayat",
      path: "/history",
    },

    {
      name: "Profil",
      path: "/profile",
    },

  ]

  return (
    <div
      className="
        fixed
        bottom-6
        left-1/2
        -translate-x-1/2
        z-50
        bg-[#0d0d0d]/95
        backdrop-blur-xl
        border
        border-white/10
        rounded-[24px]
        px-10
        py-4
        flex
        items-center
        gap-12
        shadow-2xl
      "
    >

      {menus.map((menu, index) => {

        const active =
          location.pathname === menu.path

        return (

          <button
            key={index}
            onClick={() => navigate(menu.path)}
            className="
              flex
              flex-col
              items-center
              transition-all
            "
          >

            <p
              className={`
                text-lg
                transition-all

                ${
                  active
                    ? "text-yellow-400"
                    : "text-gray-400 hover:text-white"
                }
              `}
            >
              {menu.name}
            </p>

            {active && (

              <div className="w-full h-[2px] bg-yellow-400 rounded-full mt-2"></div>

            )}

          </button>

        )
      })}

    </div>
  )
}

export default BottomNavbar