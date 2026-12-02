function UpdateProfile({ user, setUpdateProfile }) {
    console.log(user);
    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center">
            <div className="bg-white w-2/3 h-6/12 rounded-md p-4 flex flex-col">
                <div className="flex justify-between items-top pb-2">
                    <p className="text-lg font-bold text-blue-500">Overview & Update profile</p>
                    <button onClick={() => setUpdateProfile(false)}>
                        <i class="fa-solid fa-xmark text-xl text-red-700 cursor-pointer"></i>
                    </button>
                </div>
                <div className=" relative bg-blue-50 h-full rounded-md border border-blue-400 px-15 flex  gap-5 ">
                    <div className="items-center h-full w-full grid grid-cols-2">
                        <div className="shrink-0 size-70 rounded-full bg-blue-300">
                            <p className="font-bold flex justify-center items-center h-full text-9xl text-blue-900 pb-2">{user?.fullName.slice(0, 1).toUpperCase()}</p>
                        </div>
                        <div className="flex flex-col justify-center h-full  w-full gap-3">
                            <div className="flex flex-col gap-5">
                                <p className="font-bold text-blue-600 text-3xl">{user.emailId}</p>
                                <p className="font-bold text-5xl text-blue-800">{user.fullName}enthuran</p>
                                <div>
                                    <p className="font-medium text-xl text-blue-600 font-mono">userId -- {user.userId}</p>
                                    <p className="font-medium text-xl text-blue-600 font-mono">mobile -- {user.mobileNo}0778268254</p>
                                </div>
                            </div>
                        </div>
                        <div className="absolute bottom-0 right-0 p-5">
                            <button><i class="fa-regular fa-pen-to-square text-3xl text-blue-500"></i></button>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default UpdateProfile;