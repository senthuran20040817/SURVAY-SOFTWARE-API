import Login from "./Login.jsx"
import Register from "./Register.jsx"
import { useState } from "react"

function App() {
  const [authenticate, setAuthenticate] = useState(true);
  return (
    <>
      {authenticate === true ? (
        <Login setAuthenticate={setAuthenticate} />
      ) : (
        <Register setAuthenticate={setAuthenticate} />
      )}
      {console.log("authenticate : "+authenticate)}
    </>
  )
}

export default App
