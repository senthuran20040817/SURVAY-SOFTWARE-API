import { useEffect, useState } from "react";
import ProgressBar from "./ProgressBar";

function Statistics({ setStatPage, questionNo, questionObj, surveyId }) {
    const [data, setData] = useState([]);

    useEffect(() => {
        async function loadPercentage() {
            const response = await fetch(`https://api.freeprojectapi.com/api/Survey/survey-response-by-survey/${surveyId}`)
            const data = await response.json();
            setData(data);
        }
        loadPercentage();
    }, [surveyId])




    function getPercentage(optionText){
        const questionId = questionObj.questionObj.questionId;
        const relatedQuestionObj =  data.find((data) => data.questionId === questionId);
        
        if(!relatedQuestionObj) return 0;

        const labelArray = relatedQuestionObj.chartData.labels;
        const countArray = relatedQuestionObj.chartData.datasets[0].data;

        const total = countArray.reduce((sum, n) => sum + n, 0);
        const chosenOptionIndex = labelArray.findIndex((label) => optionText === label);
        const exactCount = countArray[chosenOptionIndex];

        const percentage = Math.round(exactCount * 100 / total)
        
        if(Number.isNaN(percentage)){
            return 0;
        }else{
            return percentage;
        }

    }

    return (
        <div className="fixed z-500 bg-black/50 inset-0 flex justify-center items-center">
            <div className="w-1/2 h-1/2 p-4 bg-white rounded-md flex flex-col gap-1 ">
                <div className="flex justify-between">
                    <p className="text-lg font-bold text-blue-500">Statistics Overview </p>
                    <button onClick={() => setStatPage(false)}>
                        <i class="fa-solid fa-xmark text-xl text-red-700 cursor-pointer"></i>
                    </button>
                </div>
                <div className="p-4 bg-blue-50 border min-h-0 border-blue-400 h-full rounded-md flex flex-col gap-5">
                    <p className="text-blue-700 text-lg text-justify font-bold" >{String(questionNo).padStart(2,"0")}. {questionObj.questionObj.questionText}</p>
                    <div className="flex flex-col gap-3 pl-10">
                        {
                            questionObj.optionObjArray.map((option) => (
                                <div className="flex gap-3 items-center">
                                    <p className="bg-white rounded-full size-3.5 border border-blue-400"></p>
                                    <p className="shrink-0 pb-1 text-blue-600 font-medium">{option.optionText}</p>
                                    <ProgressBar percentage={getPercentage(option.optionText)}  />
                                </div>
                            ))
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Statistics