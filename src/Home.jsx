import { useState, useEffect } from "react";
import DetailsRow from "./subComponents/DetailsRow"
import AddSurvey from "./subComponents/AddSurvey";
import UpdateProfile from "./subComponents/UserProfile";

function Home({ user, setIsUser }) {
    const [surveys, setSurveys] = useState([]);
    const [addSurvey, setAddSurvey] = useState(false);
    const [updateProfile, setUpdateProfile] = useState(false);

    const [searchText, setSearchText] = useState("");
    const filteredSurveyArray = surveys.filter((survey) => survey.surveyTitle.toLowerCase().includes(searchText.toLowerCase()));

    async function getAllSurveys() {
        try {
            const response = await fetch("https://api.freeprojectapi.com/api/Survey/GetAllSurveys", {
                method: "GET",
                headers: {
                    "Accept": "application/json, text/plain, */*"
                },
                redirect: "follow"
            })
            const data = await response.json();
            setSurveys(data.data);
        } catch (err) {
            console.error("Failed to load surveys:", err);
        }
    }

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        getAllSurveys();
    }, [])

    return (
        <section className="h-screen w-full flex flex-col">
            <div className="shrink-0 h-15 bg-blue-50 flex justify-between items-center px-3 border-b border-blue-200">
                <img className="w-40" src="src\assets\logo-light.svg" alt="" />
                <div className="h-full flex items-center gap-4">
                    <p className="font-medium text-md text-blue-950">{user?.fullName}</p>
                    <button onClick={() => setUpdateProfile(true)}  className="hover:bg-blue-600 active:bg-blue-700 bg-blue-500 cursor-pointer rounded-4xl h-12 w-12 object-cover overflow-hidden">
                        <p className="flex items-center justify-center  text-white object-cover h-full w-full font-bold text-xl pb-1">{user?.fullName.slice(0,1).toUpperCase()}</p>
                    </button>
                </div>
            </div>
            <div className="shrink-0  h-15 flex justify-between items-center px-3 ">
                <div className="h-2/3 w-1/2 border border-blue-200 rounded-4xl flex items-center px-3">
                    <input placeholder="filter surveys by searching the survey name" onChange={(e) => setSearchText(e.target.value)} type="text" className="w-full h-full outline-none flex items-center p-3 pb-3.5 text-lg text-blue-800" />
                    <button className="cursor-pointer"><i class="fa-solid fa-magnifying-glass text-blue-500"></i></button>
                </div>
                <div onClick={() => setAddSurvey(true)} className="h-2/3 border border-blue-200 select-none active:bg-blue-300 group active:text-blue-50 hover:shadow cursor-pointer bg-blue-50 w-30  rounded-4xl flex items-center justify-center pb-2">
                    <button className="text-4xl cursor-pointer group-active:text-blue-50 text-blue-400">+</button>
                </div>
            </div>
            <div className="grow min-h-0 border-blue-50 rounded-md  m-3 flex flex-col ">
                <div className="shrink-0 h-10  rounded-md mb-1 font-bold px-3 bg-blue-100  flex text-blue-500 text-md">
                    <div className="w-1/11 h-full flex items-center ">
                        <p>no</p>
                    </div>
                    <div className="w-1/11 h-full flex items-center">
                        <p>survey id</p>
                    </div>
                    <div className="w-3/11 h-full flex items-center font-bold">
                        <p>name</p>
                    </div>
                    <div className="w-1/11 h-full flex items-center justify-center">
                        <p>user id</p>
                    </div>
                    <div className="w-2/11 h-full flex items-center justify-center">
                        <p>created date</p>
                    </div>
                    <div className="w-2/11 h-full flex items-center justify-center">
                        <p>end date</p>
                    </div>
                    <div className="w-1/11 h-full flex items-center justify-center">
                        <p>active</p>
                    </div>
                </div>
                <div className="flex-1 min-h-0 font-mono flex flex-col overflow-y-auto scrollbar-none">
                    {
                        [...filteredSurveyArray].reverse().map((survey, index) =>
                        (
                            <DetailsRow
                                no={String(surveys.length - index).padStart(2,"0")}
                                surveyId={survey.surveyId}
                                name={survey.surveyTitle}
                                userId={survey.userId}
                                createTime={survey.createdOn}
                                endTime={survey.endDate}
                                isActive={survey.isActive} 
                                desc={survey.surveyDescription}
                                currentUserId={user.userId}
                            />
                        )
                        )
                    }
                </div>

            </div>

            {
                addSurvey && <AddSurvey setAddSurvey={setAddSurvey} surveys={surveys} user={user} getAllSurveys={getAllSurveys} setSurveys={setSurveys}/>
            }

            {
                updateProfile && <UpdateProfile user={user} setUpdateProfile={setUpdateProfile} setIsUser={setIsUser} />
            }
        </section>
    )
}

export default Home