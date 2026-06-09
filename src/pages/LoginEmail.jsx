import { useState } from "react"
import { useNavigate } from "react-router-dom"

function LoginEmail() {

  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = (e) => {

    e.preventDefault()

    if (
      email === "erickkusumarenno@gmail.com" &&
      password === "123456"
    ) {

      localStorage.setItem(
        "urbantrim_user",
        JSON.stringify({
          name: "Renno Erick Kusuma",
          email: "erickkusumarenno@gmail.com",
        })
      )

      navigate("/dashboard")

    } else {

      alert("Email atau Password salah")

    }

  }

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-[#111] border border-yellow-500/30 rounded-3xl p-8">

        <h1 className="text-3xl font-bold text-yellow-400 text-center mb-8">
          Masuk dengan Email
        </h1>

        <form
          onSubmit={handleLogin}
          className="space-y-4"
        >

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="
              w-full
              h-14
              px-4
              rounded-xl
              bg-[#1a1a1a]
              border
              border-white/10
              text-white
              outline-none
            "
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="
              w-full
              h-14
              px-4
              rounded-xl
              bg-[#1a1a1a]
              border
              border-white/10
              text-white
              outline-none
            "
          />

          <button
            type="submit"
            className="
              w-full
              h-14
              rounded-xl
              bg-yellow-400
              text-black
              font-semibold
            "
          >
            Masuk
          </button>

        </form>

      </div>

    </div>
  )
}

export default LoginEmail