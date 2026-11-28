function LoginInput({name, type, onChange}) {
    return (
        <div>
            <fieldset className="group border-2 rounded-lg border-gray-300 mb-2 px-3 pb-2 focus-within:border-blue-400">
                <legend className="px-1 text-sm group-focus-within:text-blue-400">{name}</legend>
                <input type={type} onChange={onChange} className="w-full py-1 outline-none not-italic p-2 " />
            </fieldset>
        </div>
    )
}

export default LoginInput;