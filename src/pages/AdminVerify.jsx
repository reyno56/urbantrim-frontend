import { useState } from "react"
import { useNavigate } from "react-router-dom"

function AdminVerify() {

  const navigate = useNavigate()

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  const handleAdminLogin = () => {

    if (
      username === "admin" &&
      password === "admin123"
    ) {

      localStorage.setItem(
        "urbantrim_admin",
        "true"
      )

      navigate("/admin/dashboard")

    } else {

      alert("Username atau Password salah")

    }

  }

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center px-6">

      <div className="w-full max-w-md bg-[#0d0d0d] border border-white/10 rounded-3xl p-8">

        <h1 className="text-4xl font-bold text-white text-center">
          Verifikasi Admin
        </h1>

        <p className="text-gray-400 text-center mt-3">
          Masuk sebagai Admin atau lanjut sebagai User
        </p>

        <div className="space-y-4 mt-8">

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
            className="w-full h-14 px-4 rounded-xl bg-[#151515] border border-white/10 text-white"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="w-full h-14 px-4 rounded-xl bg-[#151515] border border-white/10 text-white"
          />

          <button
            onClick={handleAdminLogin}
            className="w-full h-14 rounded-xl bg-yellow-400 text-black font-semibold"
          >
            Masuk Sebagai Admin
          </button>

          <button
            onClick={() =>
              navigate("/dashboard")
            }
            className="w-full h-14 rounded-xl border border-white/10 text-white"
          >
            Lanjut Sebagai User
          </button>

        </div>

      </div>

    </div>
  )
}

export default AdminVerify