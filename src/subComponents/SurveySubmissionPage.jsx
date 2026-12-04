import { useEffect, useState } from "react";

function SurveySubmissionPage({ surveyId, mainQuestionArray, name, setSurveyPage, userId }) {
    const [selectedQstnIndex, setSelectedQstnIndex] = useState([]);
    const [selectedQuestionOptionObjectArray, setSelectedQuestionOptionObjectArray] = useState([]);

    function handleSelection(questionIndex, optionIndex) {
        if (!selectedQstnIndex.includes(questionIndex)) {
            setSelectedQstnIndex([
                ...selectedQstnIndex,
                questionIndex
            ])
        }
        
        const qstnArray = mainQuestionArray[questionIndex];
        const questionId = qstnArray.questionObj.questionId;
        const optionId = qstnArray.optionObjArray[optionIndex].optionId;

        for (let i = 0; i < selectedQuestionOptionObjectArray.length; i++) {
            if (questionId === selectedQuestionOptionObjectArray[i].questionId) {
                if (optionId !== selectedQuestionOptionObjectArray[i].selectedOptionIds[0]) {
                    setSelectedQuestionOptionObjectArray(
                        selectedQuestionOptionObjectArray.map((item) => (
                            questionId === item.questionId && item.selectedOptionIds[0] !== optionId ? (
                                {...item, selectedOptionIds: [optionId]}
                            ) : item
                        ))
                    )
                    console.log(selectedQuestionOptionObjectArray);
                }
                return;
            }
        }
        const obj = {
            questionId: questionId,
            selectedOptionIds: [optionId]
        }
        setSelectedQuestionOptionObjectArray([...selectedQuestionOptionObjectArray, obj]);
    }

    async function handleSubmit() {
        console.log(selectedQuestionOptionObjectArray.length);
        console.log(mainQuestionArray.length);
        if(selectedQuestionOptionObjectArray.length === mainQuestionArray.length){
            try{            
                const response = await fetch("https://api.freeprojectapi.com/api/Survey/SubmitSurvey", {
                    method: "POST",
                    headers: {
                        "Accept": "application/json, text/plain, */*",
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        surveyId: surveyId,
                        respondentIdentifier: String(userId),
                        answers: selectedQuestionOptionObjectArray
                    })
                })

                const data = await response.json();

                if(response.ok){
                    console.log(selectedQuestionOptionObjectArray);
                    setSurveyPage(false);
                    alert(data.data);
                }

                console.log(response);
                console.log(data);
            }catch(err){
                console.error(err);
            }
        }



    }

    return (
        <div className="h-11/12 w-11/12 bg-white rounded-md p-4 font-sans flex flex-col">
            <div className="flex py-2 justify-between">
                <p className="text-lg font-bold text-blue-500">Attempt Survey</p>
                <button onClick={() => setSurveyPage(false)}>
                    <i class="fa-solid fa-xmark text-xl text-red-700 cursor-pointer"></i>
                </button>
            </div>
            <div className="flex min-h-0 gap-5 grow bg-blue-50 p-4 rounded-md border border-blue-400">
                <div className="w-2/5 flex flex-col">
                    <p className="text-blue-600 text-3xl font-bold">{name}</p>

                    <div className="grow mt-10 mb-2">
                        <div className="h-fullrounded-md grid grid-cols-7 gap-5 content-start">
                            {
                                mainQuestionArray.map((qstn, index) => (
                                    selectedQstnIndex.includes(index) ? (
                                        <p className={"bg-green-100 border border-green-400 rounded-md aspect-square flex items-center justify-center font-bold text-xl pb-1 text-green-600"}>{index + 1}</p>
                                    ) : (
                                        <p className={"bg-red-100 border border-red-400 rounded-md aspect-square flex items-center justify-center font-bold text-xl pb-1 text-red-600"}>{index + 1}</p>
                                    )
                                ))
                            }
                        </div>
                    </div>
                    <button onClick={handleSubmit} className="w-full mt-1 bg-green-700 px-6 py-2 rounded-md font-medium text-green-50 active:bg-green-800 hover:bg-green-700 cursor-pointer">Submit</button>
                </div>
                <div className="w-3/5 overflow-y-auto scrollbar-none flex flex-col gap-2">
                    {
                        mainQuestionArray.map((qstn, questionIndex) => (
                            <div className="border border-orange-400 h-fit rounded-md font-sans bg-orange-50 p-4 flex flex-col gap-3">
                                <p className="font-bold text-orange-800 font-sans">{String(questionIndex + 1).padStart(2, "0")}. {qstn.questionObj.questionText}</p>
                                <div className="pl-7">
                                    {
                                        qstn.optionObjArray.map((option, optionIndex) => (
                                            <div className="flex gap-3">
                                                <input type="radio" name={questionIndex} id={questionIndex + "-" + optionIndex} onClick={() => handleSelection(questionIndex, optionIndex)} />
                                                <label htmlFor={questionIndex + "-" + optionIndex} className="pb-1 cursor-pointer font-medium text-orange-700">{option.optionText}</label>
                                            </div>
                                        ))
                                    }
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export default SurveySubmissionPage;