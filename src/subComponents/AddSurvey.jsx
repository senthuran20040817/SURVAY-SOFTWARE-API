import { useState } from "react";
import AddQuestions from "./AddQuestions";
import AddQuestion from "./AddQuestions";

function AddSurvey({ setAddSurvey, surveys, user, getAllSurveys }) {
    const [surveyName, setSurveyName] = useState("");
    const [surveyDesc, setSurveyDesc] = useState("");
    const [endDateTime, setEndDateTime] = useState("");
    const [errorMsg, setErrorMsg] = useState("");
    const [questionPage, setQuestionPage] = useState(false);  
    const [addSurveyTempClose, setAddSurveyTempClose] = useState(false);  
    const [surveyId, setSurveyId] = useState(0);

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

        const detailsObj = {
            userId: user.userId,
            surveyTitle: surveyName,
            surveyDescription: surveyDesc,
            createdOn: getLocalDateTime(),
            endDate: endDateTime + ":00.000"
        }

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


// function AddSurvey({ setAddSurvey, surveys, user, getAllSurveys }) {
//     const [mainQuestions, setMainQuestions] = useState([]);
//     const [question, setQuestion] = useState("");
//     const [option, setOption] = useState("");
//     const [optionArray, setOptionArray] = useState([]);
//     const [errorMessage, setErrorMessage] = useState("");
//     const [surveyName, setSurveyName] = useState("");
//     const [surveyDesc, setSurveyDesc] = useState("");
//     const [endDateTime, setEndDateTime] = useState("");

//     function addThisOption() {
//         setOptionArray([...optionArray, option]);
//         setOption("");
//     }

//     function addMainQuestion() {
//         if (question !== "" && optionArray.length > 1) {
//             setErrorMessage("");
//             setMainQuestions([...mainQuestions,
//             {
//                 question: question,
//                 options: optionArray
//             }
//             ])
//             setOptionArray([]);
//             setOption("");
//             setQuestion("");
//         } else {
//             if (question === "") {
//                 setErrorMessage("Insert a question");
//             } else if (optionArray.length < 2) {
//                 setErrorMessage("Insert more that one option");
//             }
//         }
//     }

// function getLocalDateTime() {
//     const now = new Date();
//     return new Date(now.getTime() - now.getTimezoneOffset() * 60000)
//         .toISOString()
//         .slice(0, -1);
// }

// async function addToSurvey() {
//     if (!surveyName || !surveyDesc || mainQuestions.length === 0) {
//         console.log("Fill the name, end date and add at least one question");
//         return;
//     }

//     const detailsObj = {
//         userId: user.userId,
//         surveyTitle: surveyName,
//         surveyDescription: surveyDesc,
//         createdOn: getLocalDateTime(),
//         endDate: endDateTime + ":00.000"
//     }


//     try {
//         const response = await fetch("https://api.freeprojectapi.com/api/Survey/CreateSurvey", {
//             method: "POST",
//             headers: {
//                 "Accept": "application/json, text/plain, */*",
//                 "Content-Type": "application/json"
//             },
//             body: JSON.stringify(detailsObj)
//         })

//         if (!response.ok) {
//             console.log(detailsObj);
//             console.log(surveys);
//             console.log("Request failed:", response.status, await response.text());
//             return;
//         } else {
//             getAllSurveys();
//         }

//         const data = await response.json();
//         console.log(data);

//     } catch (error) {
//         console.log(error);
//     }
// }

// function getNow() {
//     return (
//         new Date().toLocaleString("sv-SE").slice(0, 16).replace(" ", "T")
//     )
// }

//     async function addQuestAndOptionsToApi(surveyId, displayOrder) {
//         const response1 = await fetch("", {
//             method: "POST",
//             headers: {
//                 "Accept": "application/json, text/plain, */*",
//                 "Content-Type": "application/json"
//             },
//             body: {
//                 "questionId": 0,
//                 "surveyId": 12,
//                 "questionText": question,
//                 "displayOrder": displayOrder
//             }
//         })
//     }




//     return (
//         <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

//             <div className="px-5 pb-5 bg-white rounded-md h-14/15 w-14/15">
//                 <div className="h-1/20 flex justify-end my-1">
//                     <button className="cursor-pointer text-red-900" onClick={() => setAddSurvey(false)} ><i class="fa-solid fa-xmark text-xl"></i></button>
//                 </div>
//                 <div className="flex gap-2 h-19/20 ">
//                     <div className="p-2 border border-blue-400 bg-blue-200 rounded-lg h-full w-1/3 flex flex-col">
//                         <p className="font-bold text-blue-900 text-2xl mb-5">Dashboard</p>
//                         <div className="grow flex flex-col gap-3">
//                             <div className="flex flex-col gap-1">
//                                 <label htmlFor="" className="text-blue-500 font-medium">Name of the Survey</label>
//                                 <input type="text" onChange={(e) => setSurveyName(e.target.value)} placeholder="Student Satisfaction Survey" className="w-full h-10 outline-none p-3 bg-blue-50 rounded-sm" />
//                             </div>
//                             <div className="flex flex-col gap-1">
//                                 <label htmlFor="" className="text-blue-500 font-medium">Description</label>
//                                 <textarea type="text" onChange={(e) => setSurveyDesc(e.target.value)} placeholder="This survey is about ..." className="w-full h-20 outline-none p-3 bg-blue-50 rounded-sm overflow-y-auto resize-none" />
//                             </div>
//                             <div className="flex flex-col gap-1">
//                                 <label htmlFor="" className="text-blue-500 font-medium">Survey End Date</label>
//                                 <input type="datetime-local" onChange={(e) => setEndDateTime(e.target.value)} min={getNow()} className="w-full h-10 outline-none p-3 bg-blue-50 rounded-sm" />
//                             </div>
//                             <div className="grow flex flex-col">
//                                 <label htmlFor="" className="text-blue-500 font-medium">Questions -- {mainQuestions.length}</label>
//                                 <div className="grow border border-blue-400 rounded-md bg-blue-50  p-2 overflow-y-auto scrollbar-none">
//                                     <div className="flex flex-col gap-1">
//                                         {
//                                             mainQuestions.map((qstn, index) =>
//                                                 <p className="text-blue-400 border border-blue-200 px-3 py-1 rounded-md bg-blue-100">{String(index + 1).padStart(2, "0")}{". "}{qstn.question}</p>
//                                             )
//                                         }
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                         <div className="flex justify-end items-center flex-col mt-2">
//                             <p className={`${mainQuestions.length > 0 ? "hidden" : "block"} italic text-red-600 text-sm`}>Add minimum 1 question to create this survay</p>
//                             <button onClick={addToSurvey} className="py-2 w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-blue-50 font-medium rounded-md cursor-pointer">Create Survey</button>
//                         </div>
//                     </div>
//                     <div className="flex flex-col border p-2 border-blue-200 bg-blue-50 rounded-md h-full w-2/3">
//                         <p className="font-bold text-blue-900 text-2xl mb-5">Add Questions</p>
//                         <div className="h-1/2 w-full bg-blue-500 rounded-md p-5 flex flex-col gap-3">
//                             <p className="font-bold text-blue-50 text-lg">{String(mainQuestions.length + 1).padStart(2, "0")}. {question}</p>
//                             <div className="font-medium text-blue-200 pl-8 flex flex-col gap-2">
//                                 {
//                                     optionArray.map((opt, index) => (
//                                         <div key={index} className="flex gap-5">
//                                             <input className="" id={"q1-" + (index + 1)} type="radio" name="q1" />
//                                             <label className="pb-1" htmlFor={"q1-" + (index + 1)} >{optionArray[index]}</label>
//                                         </div>
//                                     ))
//                                 }
//                             </div>
//                         </div>
//                         <div>
//                             <input type="text" onChange={(e) => setQuestion(e.target.value)} value={question} className="h-10 w-full outline-none mt-5 border border-blue-200 rounded-md p-2" placeholder="Insert your question here" />

//                             <div className="flex my-2">
//                                 <input placeholder=" Write your options here" value={option} onChange={(e) => setOption(e.target.value)} type="text" className="h-10 border border-blue-200 w-full rounded-md outline-none p-2 mr-2" />
//                                 <button onClick={addThisOption} className="cursor-pointer w-20 border rounded-l-md border-blue-200"><i class="text-blue-500 fa-solid fa-plus"></i></button>
//                                 <button onClick={() => optionArray.length > 0 && setOptionArray(optionArray.slice(0, -1))} className="cursor-pointer w-20 border rounded-r-md border-blue-200 mr-2"><i class="text-blue-500 fa-solid fa-minus"></i></button>
//                             </div>
//                         </div>
//                         <div className="grow flex items-center">
//                             <div className={`${errorMessage === "" ? "hidden" : "flex"} bg-red-50 border w-full py-3 border-red-300 rounded-md justify-center items-center shadow-red-400 shadow`} >
//                                 <p className="text-red-600 font-medium">{errorMessage}</p>
//                             </div>
//                         </div>

//                         <div className="flex items-start justify-end">
//                             <button onClick={addMainQuestion} className="bg-blue-600 px-6 py-2 rounded-md font-medium text-blue-50 active:bg-blue-800 hover:bg-blue-700 cursor-pointer">Add Question</button>
//                         </div>
//                     </div>
//                 </div>

//             </div>
//         </div>
//     )
// }

// export default AddSurvey;

