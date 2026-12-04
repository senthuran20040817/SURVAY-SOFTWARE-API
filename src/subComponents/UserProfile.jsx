import { useState } from "react";
import UpdateProfile from "./UpdateProfile";

function UserProfile({ user, setUpdateProfile, setIsUser }) {
    const [updatePage, setUpdatePage] = useState(false);
    console.log(user);
    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center">
            <div className={` flex bg-white w-6/10 h-8/12 rounded-md p-4 flex-col`}>
                <div className="flex justify-between items-start pb-2">
                    <p className="text-lg font-bold text-blue-500">Overview & Update profile</p>
                    <button onClick={() => setUpdateProfile(false)}>
                        <i class="fa-solid fa-xmark text-xl text-red-700 cursor-pointer"></i>
                    </button>
                </div>
                <div className=" relative bg-blue-50 h-full rounded-md border border-blue-400 px-20 flex  gap-5 ">
                    <div className="items-center h-full w-full grid grid-cols-2">
                        <div className="shrink-0 size-60 rounded-full bg-green-300">
                            <p className="font-bold flex justify-center items-center h-full text-9xl text-green-900 pb-2">{user?.fullName.slice(0, 1).toUpperCase()}</p>
                        </div>
                        <div className="flex flex-col justify-center h-full  gap-3 w-full">
                            <div className="flex flex-col gap-3 ">
                                {/* <p className="font-bold text-blue-600 text-2xl">{user.emailId}</p>
                                <p className="font-bold text-4xl text-blue-800">{user.fullName}</p> */}
                                <p className="font-bold text-4xl text-green-800">{user.fullName}</p>
                                <p className="font-bold text-green-600 text-lg">{user.emailId}</p>
                                <div>
                                    <p className="font-medium text-sm text-green-600 font-mono">userId -- {user.userId}</p>
                                    <p className="font-medium text-sm text-green-600 font-mono">mobile -- {user.mobileNo}763782052</p>
                                </div>
                            </div>
                        </div>
                        <div className="absolute bottom-0 right-0 p-5">
                            <button className="cursor-pointer" onClick={() => setUpdatePage(true)}><i class="fa-regular fa-pen-to-square text-2xl text-blue-500"></i></button>
                        </div>
                    </div>
                </div>
            </div>
            {
                updatePage && (
                    <div className={`fixed inset-0 z-100 bg-black/60 flex justify-center items-center`}>
                        <UpdateProfile user={user} setUpdatePage={setUpdatePage} setIsUser={setIsUser} />
                    </div>
                )
            }



        </div>
    )
}

export default UserProfile;