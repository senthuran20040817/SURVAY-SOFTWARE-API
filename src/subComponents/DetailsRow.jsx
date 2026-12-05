import { useEffect, useState } from "react"
import QuestionAnswers from "./QuestionAnswers";
import SurveySubmissionPage from "./SurveySubmissionPage";
import AddQuestions from "./AddQuestions";

function DetailsRow({ no, surveyId, name, userId, createTime, endTime, isActive, desc, currentUserId }) {
    const [detailsPanel, setDetailsPanel] = useState(false);
    const [userName, setUserName] = useState("");
    const [mainQuestionArray, setMainQuestionArray] = useState([]);
    const [questionNo, setQuestionNo] = useState(1);
    const [surveyPage, setSurveyPage] = useState(false);

    const [questionPage, setQuestionPage] = useState(false);

    useEffect(() => {
        async function getUserName() {
            try {
                const response = await fetch(`https://api.freeprojectapi.com/api/Survey/getUserById?id=${userId}`);
                const data = await response.json();
                setUserName(data.fullName);
            } catch (err) {
                console.error(err);
            }
        }
        getUserName();
    }, [userId])

    async function getQuestionArray() {
        let questionArray;

        try {
            const response = await fetch(`https://api.freeprojectapi.com/api/Survey/GetQuestionsBySurveyId/${surveyId}`);
            const data = await response.json();
            questionArray = data.data;
        } catch (err) {
            console.error(err);
            return;
        }

        let tempMainQuestionArray = [];
        for (let i = 0; i < questionArray.length; i++) {
            try {
                const response = await fetch(`https://api.freeprojectapi.com/api/Survey/GetOptionsByQuestionId/${questionArray[i].questionId}`);
                const data = await response.json();
                const obj = {
                    questionObj: questionArray[i],
                    optionObjArray: data.data
                }
                tempMainQuestionArray.push(obj);
            } catch (err) {
                console.error(err);
                return;
            }
        }
        setMainQuestionArray(tempMainQuestionArray);
    }

    function onClickSurveyRow() {
        setDetailsPanel(true);
        getQuestionArray();
    }

    function attemptSurvey() {
        setDetailsPanel(false);
        setSurveyPage(true);
    }

    function addQuestions() {
        setQuestionPage(true);
    }

    return (
        <>
            <div onClick={onClickSurveyRow} className={`text-sm hover:bg-blue-200 active:bg-blue-300 cursor-pointer shrink-0 h-10 font-mono px-3 flex text-blue-500 text-md w-full ${no % 2 === 1 ? "bg-blue-50" : "bg-blue-100"}`}>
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
                    {isActive ?
                        <p className="text-green-500 bg-green-50  border shadow-green-10 border-green-400 rounded-md text-sm px-4">true</p>
                        :
                        <p className="text-red-500 bg-red-50  border shadow-green-10 border-red-400 rounded-md text-sm px-4">false</p>
                    }
                </div>
            </div>


            {
                detailsPanel && (
                    <div className={`font-sans fixed bg-black/50 font- z-250 inset-0 flex items-center justify-center`}>

                        <div className="h-11/12 w-11/12 bg-white rounded-md p-4 flex flex-col gap-2">
                            <div className="flex justify-between">
                                <p className="text-lg font-bold text-blue-500">Specific Survey Overview</p>
                                <button onClick={() => setDetailsPanel(false)}>
                                    <i class="fa-solid fa-xmark text-xl text-red-700 cursor-pointer"></i>
                                </button>
                            </div>
                            <div className="grow bg-blue-50  w-full rounded-md p-5 border border-blue-200 flex gap-5">
                                <div className="h-full w-1/3 flex flex-col">
                                    <p className="shrink-0 font-bold text-4xl text-blue-500">{name}</p>
                                    <p className="my-5 text-justify text-blue-400 font-medium">{desc}</p>
                                    <div className="w-full grid grid-cols-[1.7fr_0.2fr_5fr] grid-rows-[20px_20px_20px_20px_20px_20px] gap-3 font-mono text-sm">
                                        <p className="h-10 text-blue-500 font-medium">Deadline</p>
                                        <p className="h-10 text-blue-500">:</p>
                                        <p className="h-10 text-red-400 font-bold">{endTime.replace("T", " ")}</p>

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
                                        <p className="h-10 font-bold text-green-700">{createTime.slice(0, -4).replace("T", " ")}</p>
                                    </div>
                                    <div className="grow justify-end flex flex-col">
                                        <button onClick={addQuestions} className="w-full mt-1 bg-green-700 px-6 py-2 rounded-md font-medium text-green-50 active:bg-green-900 hover:bg-green-800 cursor-pointer">Add More Questions</button>
                                        <button onClick={attemptSurvey} className="w-full mt-1 bg-orange-700 px-6 py-2 rounded-md font-medium text-orange-50 active:bg-orange-900 hover:bg-orange-800 cursor-pointer">Attempt Survey</button>
                                    </div>

                                </div>

                                <div className="h-full w-2/3">
                                    <div className="w-full h-full flex flex-col gap-2">
                                        <div className="bg-blue-100 h-full rounded-md border border-blue-500 p-5 flex flex-col justify-between">
                                            <div className="flex flex-col gap-5">
                                                {
                                                    mainQuestionArray.length > 0 && (<QuestionAnswers questionNo={questionNo} questionObj={mainQuestionArray[questionNo - 1]} surveyId={surveyId} />)
                                                }
                                            </div>
                                            <div className="h-10 mb-2">
                                                <div className="flex justify-between gap-5 text-blue-400">
                                                    <button onClick={() => questionNo > 1 && setQuestionNo(questionNo - 1)} className="shrink-0 bg-white size-10 flex items-center justify-center rounded-3xl cursor-pointer hover:bg-blue-50 active:bg-blue-100  active:text-white "><i class="fa-solid fa-angle-left"></i></button>
                                                    <button onClick={() => questionNo < mainQuestionArray.length && setQuestionNo(questionNo + 1)} className="shrink-0 bg-white size-10 flex items-center justify-center rounded-3xl cursor-pointer hover:bg-blue-50 active:bg-blue-100  active:text-white"><i class="fa-solid fa-angle-right"></i></button>
                                                </div>
                                            </div>


                                        </div>

                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                )

            }

            {
                surveyPage && (
                    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
                        <SurveySubmissionPage surveyId={surveyId} mainQuestionArray={mainQuestionArray} name={name} setSurveyPage={setSurveyPage} userId={currentUserId} />
                    </div>
                )
            }
            {
                questionPage && (
                    <AddQuestions surveyId={surveyId} setQuestionPage={setQuestionPage} />
                )
            }


        </>


    )
}

export default DetailsRow