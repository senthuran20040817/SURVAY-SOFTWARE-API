import LoginInput from "./subComponents/LoginInput";

function Register() {
    return (
        <section className="h-screen flex items-center justify-center italic">
            <div className="h-3/4 w-5/15 rounded-xl shadow-xl p-3 flex flex-col border border-blue-200">
                <div>
                    <h1 className="font-medium not-italic text-3xl text-blue-400 mb-5">Register to the system</h1>

                    <LoginInput
                        name="Email"
                        type="email"
                    />
                    <LoginInput
                        name="Password"
                        type="password"
                    />
                    <LoginInput
                        name="Full Name"
                        type="text"
                    />
                    <LoginInput
                        name="Mobile No."
                        type="tel"
                    />
                </div>
                <div className="grow flex justify-end flex-col gap-2">
                    <button className="w-full not-italic bg-blue-400 h-10 rounded-md font-bold text-white hover:bg-blue-500 cursor-pointer active:bg-blue-600">register</button>
                    <p className="text-center text-gray-600">Already have an account? <span className="text-blue-400 not-italic "><a href="">Login</a></span></p>
                </div>
            </div>
        </section>
    )
}

export default Register;