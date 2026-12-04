import Login from "./Login.jsx"
import Register from "./Register.jsx"
import Home from "./Home.jsx";
import { useState } from "react"

function App() {
  const [authenticate, setAuthenticate] = useState(true);
  const [isUser, setIsUser] = useState(null);

  return (
    <>
      {authenticate === true ? (
        isUser===null ? <Login setAuthenticate={setAuthenticate} setIsUser={setIsUser} /> : <Home user={isUser} setIsUser={setIsUser} />
      ) : (
        <Register setAuthenticate={setAuthenticate} />
      )}
      {console.log("authenticate : "+authenticate)}
    </>
  )
}

export default App
