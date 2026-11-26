function Login() {
    return (
        <section className="h-screen flex items-center justify-center">
            <div className="h-5/8 w-4/15 bg-amber-600 border border-amber-300 rounded-xl shadow-xl p-3">
                <h1 className="font-bold text-3xl text-amber-400">Login</h1>
                <div className="">
                    <p>email</p>
                    <input type="email" className="w-full h-10 bg-amber-50 rounded-sm" />
                </div>
            </div>
        </section>
    )
}

export default Login