import { useState } from "react";

function UpdateProfile({ user, setUpdatePage, setIsUser }) {
    const userEmail = user.emailId;
    const userPassword = user.password;
    const userFullName = user.fullName;
    const userMobileNo = user.mobileNo;

    const [email, setEmail] = useState(userEmail);
    const [password, setPassword] = useState(userPassword);
    const [fullName, setFullName] = useState(userFullName);
    const [mobileNo, setMobileNo] = useState(userMobileNo);

    async function updateUser() {
        if (userEmail !== email || userPassword !== password || userFullName !== fullName || userMobileNo !== mobileNo) {
            if(confirm("Are you sure on changing your profile details?")){
                const res = await fetch(`https://api.freeprojectapi.com/api/Survey/getUserById?id=${user.userId}`);
                const fullUser = await res.json();
                
                const response = await fetch(
                    `https://api.freeprojectapi.com/api/Survey/updateUser?id=${user.userId}`,
                    {
                        method: "PUT",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            ...fullUser,
                            emailId: email,
                            password: password,
                            fullName: fullName,
                            mobileNo: mobileNo
                        })
                    }
                );
    
                if (response.ok) {
                    console.log("update success");
    
                    const res = await fetch(`https://api.freeprojectapi.com/api/Survey/getUserById?id=${user.userId}`);
                    const fullUser = await res.json();
    
                    setIsUser(fullUser);
                    setUpdatePage(false);
                }
            }else{
                setUpdatePage(false);
            }
            
            
        }
    }

    async function deleteAcc() {
        try{
            const response = await fetch(`https://api.freeprojectapi.com/api/Survey/deleteUserById?id=${user.userId}`,{
                method: "DELETE",
                headers: {
                    "Accept": "application/json, text/plain, */*"
                }
            });

            if(response.ok){
                console.log("deleted");
            }
        }catch(err){
            console.error(err);
        }
    }

    function deleteUser() {
        if(confirm("Are you sure on deleting your account?")) {
            console.log("yes");
            deleteAcc();
            window.location.reload();
        }else{
            console.log("no");
            setUpdatePage(false);
        }
    }



    return (
        <div className="bg-white w-1/3 h-4/6 rounded-md p-4 flex flex-col">
            <div className="flex justify-between items-start pb-2">
                <p className="text-lg font-bold text-blue-500">Overview & Update profile</p>
                <button onClick={() => setUpdatePage(false)}>
                    <i class="fa-solid fa-xmark text-xl text-red-700 cursor-pointer"></i>
                </button>
            </div>
            <div className=" grow rounded-md bg-blue-50 border border-blue-400 p-4 flex flex-col">
                <div className="grow flex flex-col gap-5">
                    <div className="flex gap-1 justify-center items-center">
                        <p className="w-1/3 text-blue-500 font-medium">email</p>
                        <input onChange={(e) => setEmail(e.target.value)} className="rounded-md grow border border-blue-400 p-1 outline-none" type="text" value={email} />
                    </div>
                    <div className="flex gap-1">
                        <p className="w-1/3 text-blue-500 font-medium">password</p>
                        <input onChange={(e) => setPassword(e.target.value)} className="rounded-md grow border border-blue-400 p-1 outline-none" type="text" value={password} />
                    </div>
                    <div className="flex gap-1">
                        <p className="w-1/3 text-blue-500 font-medium">fullName</p>
                        <input onChange={(e) => setFullName(e.target.value)} className="rounded-md grow border border-blue-400 p-1 outline-none" type="text" value={fullName} />
                    </div>
                    <div className="flex gap-1">
                        <p className="w-1/3 text-blue-500 font-medium">mobileNo</p>
                        <input onChange={(e) => setMobileNo(e.target.value)} className="rounded-md grow border border-blue-400 p-1 outline-none" type="text" value={mobileNo} />
                    </div>
                </div>
                <button onClick={updateUser} className="bg-blue-600 px-6 py-2 rounded-md font-medium text-blue-50 active:bg-blue-800 hover:bg-blue-700 cursor-pointer">Update User Details</button>
                <button onClick={deleteUser} className="mt-1 bg-red-600 px-6 py-2 rounded-md font-medium text-red-50 active:bg-red-800 hover:bg-red-700 cursor-pointer">Delete Account</button>
            </div>
        </div>
    )
}

export default UpdateProfile;