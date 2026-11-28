import { useState } from "react";
import LoginInput from "./subComponents/LoginInput";

function Register({ setAuthenticate }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [error, setError] = useState("");
    
    async function register() {
        if (!(email==="" || password==="" || name==="" || phone==="")){
            setError("");
            const response = await fetch("https://api.freeprojectapi.com/api/Survey/register",{
                method: "POST",
                headers: {
                    "Accept": "application/json, text/plain, */*",
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    emailId: email,
                    password: password,
                    fullName: name,
                    mobileNo: phone
                })
            })   
            
            const data = await response.text();
            console.log(response.status, data);
            if(response.ok){
                setError("Successful Registration");
                setAuthenticate(true);
            }else{
                setError(data);
            }
        }else{
            setError("Fill every field to register");
        }
    }

    return (
        <section id="register" className="h-screen flex items-center justify-center italic">
            <div className="h-3/4 w-5/15 rounded-xl shadow-xl p-3 flex flex-col border border-blue-200">
                <div>
                    <h1 className="font-medium not-italic text-3xl text-blue-400 mb-5">Register to the system</h1>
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
                    <LoginInput
                        name="Full Name"
                        type="text"
                        onChange={(e) => setName(e.target.value)}
                    />
                    <LoginInput
                        name="Mobile No."
                        type="tel"
                        onChange={(e) => setPhone(e.target.value)}
                    />
                    <p className="text-red-500 text-center">{error}</p>
                </div>
                <div className="grow flex justify-end flex-col gap-2">
                    <button onClick={register} className="w-full not-italic bg-blue-400 h-10 rounded-md font-bold text-white hover:bg-blue-500 cursor-pointer active:bg-blue-600">register</button>
                    <p className="text-center text-gray-600">Already have an account? <span onClick={() => setAuthenticate(true)} className="text-blue-400 not-italic cursor-pointer">Login</span></p>
                </div>
            </div>
        </section>
    )
}

export default Register;