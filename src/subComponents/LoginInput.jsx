function LoginInput({name, type}) {
    return (
        <div className="mb-3">
            <p className="text-gray-600 mb-1">{name}</p>
            <input type={type} className="not-italic w-full h-10 border-gray-200 rounded-sm p-2 border-2 focus:border-blue-300 focus:outline-0" />
        </div>
    )
}

export default LoginInput;