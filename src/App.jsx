import Login from "./Login.jsx"
import Register from "./Register.jsx"
import Home from "./Home.jsx";
import { useState } from "react"

function App() {
  const [authenticate, setAuthenticate] = useState(true);
  const [isUser, setIsUser] = useState(false);
  return (
    <>
      {authenticate === true ? (
        !isUser ? <Login setAuthenticate={setAuthenticate} setIsUser={setIsUser} /> : <Home />
      ) : (
        <Register setAuthenticate={setAuthenticate} />
      )}
      {console.log("authenticate : "+authenticate)}
    </>
  )
}

export default App
