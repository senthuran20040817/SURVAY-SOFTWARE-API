import { useEffect, useState } from "react";
import AddQuestions from "./AddQuestions";

function AddSurvey({ setAddSurvey, surveys, user, setSurveys }) {
    const [surveyName, setSurveyName] = useState("");
    const [surveyDesc, setSurveyDesc] = useState("");
    const [endDateTime, setEndDateTime] = useState("");
    const [errorMsg, setErrorMsg] = useState("");
    const [questionPage, setQuestionPage] = useState(false);  
    const [addSurveyTempClose, setAddSurveyTempClose] = useState(false);  
    const [surveyId, setSurveyId] = useState(0);

    useEffect(() => {
        console.log(user);
    })

    function getNow() {
        return (
            new Date().toLocaleString("sv-SE").slice(0, 16).replace(" ", "T")
        )
    }

    function getLocalDateTime() {
        const now = new Date();
        return new Date(now.getTime() - now.getTimezoneOffset() * 60000)
            .toISOString()
            .slice(0, -1);
    }

    async function addToSurvey() {
        // setQuestionPage(true);
        if (surveyName === "" || surveyDesc === "") {
            setErrorMsg("Fill all the textfields !!!");
            return;
        }
        console.log(user);
        const detailsObj = {
            userId: user.userId,
            surveyTitle: surveyName,
            surveyDescription: surveyDesc,
            createdOn: getLocalDateTime(),
            endDate: endDateTime + ":00.000"
        }
        console.log("hello");
        try {
            const response = await fetch("https://api.freeprojectapi.com/api/Survey/CreateSurvey", {
                method: "POST",
                headers: {
                    "Accept": "application/json, text/plain, */*",
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(detailsObj)
            })

            if (!response.ok) {
                console.log(detailsObj);
                console.log(surveys);
                console.log("Request failed:", response.status, await response.text());
                return;
            } else {
                setErrorMsg("");
                setQuestionPage(true);
                setAddSurveyTempClose(true);
                setSurveys([...surveys, detailsObj]);
            }

            const data = await response.json();
            setSurveyId(data.data.surveyId);

        } catch (error) {
            console.log(error);
        }
    }

    return (
        <>
            <div className={`${addSurveyTempClose ? "hidden" : "flex"} fixed bg-black/50 inset-0 justify-center items-center w-full h-screen`}>
                <div className="bg-white rounded-md w-1/2 h-3/4 p-4 flex flex-col gap-2">
                    <div className="flex justify-between">
                        <p className="text-lg font-bold text-blue-500">Create Survey</p>
                        <button className="cursor-pointer text-red-900" onClick={() => setAddSurvey(false)} ><i class="fa-solid fa-xmark text-xl"></i></button>
                    </div>
                    <div className="grow bg-blue-50 border border-blue-400 rounded-md p-4 flex flex-col gap-5">
                        <div className="flex flex-col gap-1">
                            <label htmlFor="" className="text-blue-500 font-medium">Name of the Survey</label>
                            <input type="text" onChange={(e) => setSurveyName(e.target.value)} placeholder="Student Satisfaction Survey" className="w-full h-10 outline-none p-3 bg-white rounded-sm" />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label htmlFor="" className="text-blue-500 font-medium">Description</label>
                            <textarea type="text" onChange={(e) => setSurveyDesc(e.target.value)} placeholder="This survey is about ..." className="w-full h-20 outline-none p-3 bg-white rounded-sm overflow-y-auto resize-none" />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label htmlFor="" className="text-blue-500 font-medium">Survey End Date</label>
                            <input type="datetime-local" onChange={(e) => setEndDateTime(e.target.value)} min={getNow()} className="w-full h-10 outline-none p-3 bg-white rounded-sm" />
                        </div>
                        <div className={`${errorMsg !== "" && "grow"} grow flex items-center justify-center ${errorMsg === "" ? "hidden" : "block"}`} >
                            <p className="text-red-500">{errorMsg}</p>
                        </div>
                        <div className={`flex items-end justify-end ${errorMsg === "" && "grow"}`}>
                            <button onClick={addToSurvey} className="bg-blue-600 px-6 py-2 rounded-md font-medium text-blue-50 active:bg-blue-800 hover:bg-blue-700 cursor-pointer">Register Survey & Add Questions</button>
                        </div>
                    </div>
                </div>
            </div>
            {questionPage && <AddQuestions surveyId={surveyId}  setQuestionPage={setQuestionPage} />}
        </>
    )
}

export default AddSurvey;