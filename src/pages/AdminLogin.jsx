import { useState } from "react"
import { useNavigate } from "react-router-dom"

function AdminLogin() {

  const navigate = useNavigate()

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = (e) => {

    e.preventDefault()

    if (
      username === "admin" &&
      password === "admin123"
    ) {

      localStorage.setItem(
        "admin_logged_in",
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
          Admin Login
        </h1>

        <p className="text-gray-400 text-center mt-3">
          Masuk ke Dashboard UrbanTrim
        </p>

        <form
          onSubmit={handleLogin}
          className="mt-8 space-y-5"
        >

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
            className="w-full h-14 px-4 rounded-xl bg-[#151515] border border-white/10 text-white outline-none"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="w-full h-14 px-4 rounded-xl bg-[#151515] border border-white/10 text-white outline-none"
          />

          <button
            type="submit"
            className="w-full h-14 rounded-xl bg-yellow-400 text-black font-semibold"
          >
            Login
          </button>

        </form>

      </div>

    </div>
  )
}

export default AdminLogin