import Navbar from "../components/Navbar"

function Home() {
  return (
    <div>
      <Navbar />

      <div style={{ padding: "40px" }}>
        <h1>Modern Barbershop Booking</h1>

        <p style={{ marginTop: "10px" }}>
          Book your haircut easily with UrbanTrim.
        </p>

        <button
          style={{
            marginTop: "20px",
            padding: "12px 24px",
            background: "#f5b041",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Book Now
        </button>
      </div>
    </div>
  )
}

export default Home