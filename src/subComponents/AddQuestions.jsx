import { useEffect, useState } from "react";

function AddQuestion({ surveyId, setQuestionPage }) {
    const [questionCount, setQuestionCount] = useState(0);
    const [question, setQuestion] = useState("");
    const [optionArray, setOptionArray] = useState([]);
    const [option, setOption] = useState("");

    useEffect(() => {
        async function getQuestionCount() {
            const response = await fetch(`https://api.freeprojectapi.com/api/Survey/GetQuestionsBySurveyId/${surveyId}`);
            const data = await response.json();
            console.log(data.data.length);
            setQuestionCount(data.data.length);
        }
        getQuestionCount();
    }, [surveyId])
    
    
    
    function addThisOption() {
        if (option) {
            setOptionArray([...optionArray, option]);
            setOption("");
        }
    }

    async function addQuestion() {
        if(question !== "" && optionArray.length > 1){
            try {
                const response1 = await fetch("https://api.freeprojectapi.com/api/Survey/AddQuestion", {
                    method: "POST",
                    headers: {
                        "Accept": "application/json, text/plain, */*",
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        "questionId": 0,
                        "surveyId": surveyId,
                        "questionText": question,
                        "displayOrder": questionCount + 1
                    })
                })

                if (!response1.ok) {
                    console.log("question not saved");
                    return;
                }

                setQuestion("");
                

                const data = await response1.json();
                const questionId = data.data.questionId;

                for (let i = 0; i < optionArray.length; i++) {
                    const response2 = await fetch("https://api.freeprojectapi.com/api/Survey/AddOption", {
                        method: "POST",
                        headers: {
                            "Accept": "application/json, text/plain, */*",
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            "optionId": 0,
                            "questionId": questionId,
                            "optionText": optionArray[i],
                            "displayOrder": i + 1
                        })
                    })

                    if(!response2.ok) {
                        console.log("Option not saved: "+optionArray[i]);
                        return;
                    }else{
                        console.log("opt saved "+i);
                    }
                }
                setOptionArray([]);
            } catch (err) {
                console.error(err);
            }
            setQuestionCount(questionCount + 1);
        }
    }

    return (
        <div className="fixed inset-0 bg-black/50 w-full h-full z-1000 flex justify-center items-center font-sans">
            <div className="w-3/4 h-3/4 bg-white rounded-md p-4 flex flex-col gap-2">
                <div className="flex justify-between">
                    <p className="text-lg font-bold text-blue-500">Add Questions to the Survey</p>
                    <button className="cursor-pointer text-red-900" onClick={() => setQuestionPage(false)} ><i class="fa-solid fa-xmark text-xl"></i></button>
                </div>
                <div className="bg-blue-50 grow rounded-md border border-blue-400 p-3 flex flex-col gap-4 min-h-0">
                    <div className="bg-blue-500 grow rounded-md p-5 flex flex-col gap-3 min-h-0">
                        <p className="font-bold text-lg text-blue-50">{String(questionCount + 1).padStart(2, "0")}. {question}</p>
                        <div className="flex flex-col gap-2 pl-10 flex-1 min-h-0 overflow-y-auto">
                            {
                                optionArray.map((opt, index) => (
                                    <label key={index} className="text-blue-50 font-medium" ><input type="radio" name="q" /> {opt}</label>
                                ))
                            }
                        </div>
                    </div>

                    <div className="flex flex-col gap-2">
                        <input type="text" value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Insert the Question Here" className="w-full h-10 outline-none p-3 rounded-sm bg-white" />
                        <div className="flex my-2">
                            <input placeholder=" Write your options here" value={option} onChange={(e) => setOption(e.target.value)} type="text" className="h-10 border border-blue-200 w-full rounded-md outline-none p-2 mr-2" />
                            <button onClick={addThisOption} className="cursor-pointer w-20 border rounded-l-md border-blue-200"><i class="text-blue-500 fa-solid fa-plus"></i></button>
                            <button onClick={() => optionArray.length > 0 && setOptionArray(optionArray.slice(0, -1))} className="cursor-pointer w-20 border rounded-r-md border-blue-200"><i class="text-blue-500 fa-solid fa-minus"></i></button>

                        </div>
                        <div className="flex justify-end">
                            <button onClick={addQuestion} className="bg-blue-600 px-6 py-2 rounded-md font-medium text-blue-50 active:bg-blue-800 hover:bg-blue-700 cursor-pointer">Add The Question</button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default AddQuestion;