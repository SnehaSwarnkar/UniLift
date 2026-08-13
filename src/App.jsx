import { useState } from "react"
import Login from "./Login"
import Dashboard from "./Dashboard"
import GiveRide from "./GiveRide"
import TakeRide from "./TakeRide"
import "./App.css"

function App() {

  const [page, setPage] = useState("login")

  const handleLogin = () => {
    setPage("dashboard")
  }

  const goToGiveRide = () => {
    setPage("giveRide")
  }

  const goToTakeRide = () => {
    setPage("takeRide")
  }

  const goBack = () => {
    setPage("dashboard")
  }

  return (

    <div>

      {page === "login" && (
        <Login onLogin={handleLogin} />
      )}

      {page === "dashboard" && (
        <Dashboard
          onGiveRide={goToGiveRide}
          onTakeRide={goToTakeRide}
        />
      )}

      {page === "giveRide" && (
        <GiveRide goBack={goBack} />
      )}

      {page === "takeRide" && (
        <TakeRide goBack={goBack} />
      )}

    </div>

  )
}

export default App