import { useState } from "react"

function Login({ onLogin }) {

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")

  function handleLogin() {

    if(name !== "" && email !== ""){

      const user = {
        name: name,
        email: email
      }

      onLogin(user)
    }
    else{
      alert("Please enter name and email")
    }
  }

  return (

    <div className="login-page">

      <div className="login-card">

        <h1>UniLift</h1>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button onClick={handleLogin}>
          Login
        </button>

      </div>

    </div>
  )
}

export default Login