import { useState } from "react";
import Statistics from "./Statistics";

function QuestionAnswers({ questionNo, questionObj, surveyId }) {
    const optionArray = questionObj.optionObjArray;
    const [statPage, setStatPage] = useState(false);

    function seeStatistics() {
        setStatPage(true);
    }

    return (
        <>
            <p className="font-bold text-blue-600 text-xl">{String(questionNo).padStart(2, "0")}. {questionObj.questionObj.questionText} <span onClick={seeStatistics} className="whitespace-nowrap bg-red-50 text-red-500 rounded-sm py-1 border border-red-400 text-sm font-medium px-2 hover:text-white hover:bg-red-500 cursor-pointer"><i class="fa-solid fa-chart-simple"></i> see statstics</span> </p>
            <div className="flex flex-col items-start gap-4 h-50">
                {
                    optionArray.map((opt) => (
                        <div className="flex items-center gap-2 pl-10">
                            <p className="size-3 border border-blue-300 bg-white rounded-xl"></p>
                            <label className="text-blue-500 font-medium" htmlFor="1">{opt.optionText}</label>
                        </div>
                    ))
                }
            </div>
            {
                statPage && <Statistics setStatPage={setStatPage} questionNo={questionNo} questionObj={questionObj} surveyId={surveyId} />
            }
        </>
    )
}

export default QuestionAnswers;