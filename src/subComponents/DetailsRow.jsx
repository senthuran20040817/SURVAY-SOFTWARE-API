import { useEffect, useState } from "react"

function DetailsRow({ no, surveyId, name, userId, createTime, endTime, isActive }) {
    const [detailsPanel, setDetailsPanel] = useState(false);
    const [userName, setUserName] = useState("");



    useEffect(() => {
        async function getUserName() {
            try{
                const response = await fetch(`https://api.freeprojectapi.com/api/Survey/getUserById?id=${userId}`);
                const data = await response.json();
                setUserName(data.fullName);
            }catch(err){
                console.error(err);
            }
        }
        getUserName();
    },[userId])


    return (
        <>
            <div onClick={() => setDetailsPanel(true)} className={`hover:bg-blue-200 active:bg-blue-300 cursor-pointer shrink-0 h-10 font-mono px-3 flex text-blue-500 text-md w-full ${no % 2 === 1 ? "bg-blue-50" : "bg-blue-100"}`}>
                <div className="w-1/11 h-full flex items-center ">
                    <p>{no}</p>
                </div>
                <div className="w-1/11 h-full flex items-center">
                    <p>{surveyId}</p>
                </div>
                <div className="w-3/11 h-full flex items-center font-bold">
                    <p>{name}</p>
                </div>
                <div className="w-1/11 h-full flex items-center justify-center">
                    <p>{userId}</p>
                </div>
                <div className="w-2/11 h-full flex items-center justify-center">
                    <p>{createTime.slice(0, 10) + " " + createTime.slice(11, 19)}</p>
                </div>
                <div className="w-2/11 h-full flex items-center justify-center">
                    <p>{endTime.slice(0, 10) + " " + endTime.slice(11, 19)}</p>
                </div>
                <div className="w-1/11 h-full flex items-center justify-center">
                    <p>{isActive ? "true" : "false"}</p>
                </div>
            </div>
            <div className={`${detailsPanel ? "block" : "hidden"} font-sans fixed bg-black/50 font- z-500 inset-0 flex items-center justify-center`}>
                
                <div className="h-11/12 w-11/12 bg-white rounded-md p-4 flex flex-col gap-2">
                    <div className="flex justify-end">
                        <button onClick={() => setDetailsPanel(false)}>
                            <i class="fa-solid fa-xmark text-xl text-red-700 cursor-pointer"></i>
                        </button>
                    </div>                                                              
                    <div className="grow bg-blue-50  w-full rounded-md p-5 border border-blue-200 flex gap-5">
                        <div className="h-full w-1/3 flex flex-col">
                            <p className="shrink-0 font-bold text-4xl text-blue-500 mb-10">{name}</p>
                            <div className="w-full grid grid-cols-[1.7fr_0.2fr_5fr] grid-rows-[20px_20px_20px_20px_20px_20px] mb-10 gap-3 font-mono text-sm">
                                <p className="h-10 text-blue-500 font-medium">Deadline</p>
                                <p className="h-10 text-blue-500">:</p>
                                <p className="h-10 text-red-400 font-bold">{endTime.replace("T"," ")}</p>
                                
                                <p className="h-10  text-blue-500 font-medium">Survey Id</p>
                                <p className="h-10 text-blue-500">:</p>
                                <p className="h-10 font-bold text-green-700">{surveyId}</p>
                                
                                <p className="h-10  text-blue-500 font-medium">Created By</p>
                                <p className="h-10 text-blue-500">:</p>
                                <p className="h-10 font-bold text-green-700">{userName}</p>
                                
                                <p className="h-10  text-blue-500 font-medium">User Id</p>
                                <p className="h-10 text-blue-500">:</p>
                                <p className="h-10 font-bold text-green-700">{userId}</p>
                                
                                <p className="h-10  text-blue-500 font-medium">Created On</p>
                                <p className="h-10 text-blue-500">:</p>
                                <p className="h-10 font-bold text-green-700">{createTime.slice(0,-4).replace("T"," ")}</p>
                                
                            </div>
                            
                        </div>

                        <div className="h-full w-2/3">
                            <div className="w-full h-full flex flex-col gap-2">
                                <div className="bg-blue-100 h-full rounded-md border border-blue-500 p-5 flex flex-col justify-between">
                                    <div className="flex flex-col gap-5">
                                        <p className="font-bold text-blue-600 text-xl">01. How are you?</p>
                                        <div className="flex flex-col items-start gap-4 h-50">
                                            <div className="flex items-center gap-2 pl-10">
                                                <input type="radio" name="option" id="1" />
                                                <label className="text-blue-500 font-medium" htmlFor="1">Good</label>
                                            </div>
                                            <div className="flex items-center gap-2 pl-10">
                                                <input type="radio" name="option" id="2" />
                                                <label className="text-blue-500 font-medium" htmlFor="2">not good</label>
                                            </div>
                                            <div className="flex items-center gap-2 pl-10">
                                                <input type="radio" name="option" id="3" />
                                                <label className="text-blue-500 font-medium" htmlFor="3">not bad</label>
                                            </div>
                                            <div className="flex items-center gap-2 pl-10">
                                                <input type="radio" name="option" id="4" />
                                                <label className="text-blue-500 font-medium" htmlFor="4">bad</label>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="h-10 mb-2">
                                        <div className="flex justify-between gap-5 text-blue-400 ">
                                            <button className="shrink-0 bg-white size-10 flex items-center justify-center rounded-3xl cursor-pointer hover:bg-blue-50 active:bg-blue-100  active:text-white "><i class="fa-solid fa-angle-left"></i></button>
                                            <button className="shrink-0 bg-white size-10 flex items-center justify-center rounded-3xl cursor-pointer hover:bg-blue-50 active:bg-blue-100  active:text-white"><i class="fa-solid fa-angle-right"></i></button>
                                        </div>
                                    </div>


                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </>


    )
}

export default DetailsRow