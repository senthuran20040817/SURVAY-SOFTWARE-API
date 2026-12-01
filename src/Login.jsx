import { useState } from "react";
import LoginInput from "./subComponents/LoginInput";

function Login({ setAuthenticate, setIsUser }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    async function login() {
        if (!(email === "" || password === "")){
            setError("");
            const response = await fetch("https://api.freeprojectapi.com/api/Survey/login", {
                method: "POST",
                headers: { 
                    "Content-Type": "application/json" 
                },
                body: JSON.stringify({
                    emailId: email,
                    password: password
                })
            })

            const data = await response.text();
            if(response.ok){
                setError("Successful Login");
                const userDetail = await getName();
                setIsUser(userDetail);
            }else{
                setError(data);
            }
        }else{
            setError("Fill every field to login");
        }
    }

    async function getName() {
        const response = await fetch("https://api.freeprojectapi.com/api/Survey/getAllUsers");
        const data = await response.json();
        console.log(data);
        
        const userDetail = data.find((obj) => obj.emailId===email);
        return userDetail;
    }
    
    
    return (
        <section className="h-screen flex items-center justify-center italic">
            <div className="h-5/8 w-4/15 rounded-xl shadow-xl p-3 flex flex-col border border-blue-200">
                <div>
                    <h1 className="font-medium not-italic text-3xl text-blue-400 mb-5">Login to survey</h1>

                    <LoginInput
                        name="Email"
                        type="email"
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <LoginInput
                        name="Password"
                        type="password"
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <p className="text-red-500 text-center">{error}</p>
                </div>
                <div className="grow flex justify-end flex-col gap-2">
                    <p className="text-center text-gray-600">Don't have an account? <span onClick={() => setAuthenticate(false)} className="text-blue-400 not-italic cursor-pointer">Register</span></p>
                    <button onClick={login} className="w-full not-italic bg-blue-400 h-10 rounded-md font-bold text-white hover:bg-blue-500 cursor-pointer active:bg-blue-600">login</button>
                </div>
            </div>
        </section>
    )
}

export default Login