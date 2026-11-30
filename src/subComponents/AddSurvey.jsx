import { useState } from "react";

function AddSurvey({ setAddSurvey }) {
    const [mainQuestions, setMainQuestions] = useState([]);
    const [question, setQuestion] = useState("");
    const [option, setOption] = useState("");
    const [optionArray, setOptionArray] = useState([]);
    const [optionType, setOptionType] = useState("radio");
    const [errorMessage, setErrorMessage] = useState("");

    function addThisOption() {
        setOptionArray([...optionArray, option]);
        setOption("");
    }

    function addMainQuestion() {
        if (question !== "" && (((optionType === "radio" || optionType === "checkbox") && optionArray.length > 1) || ((optionType === "text" || optionType === "textArea") && optionArray.length === 0))) {
            setErrorMessage("");
            setMainQuestions([...mainQuestions,
                {
                    question: question,
                    type: optionType,
                    options: optionArray
                }
            ])
            setOptionArray([]);
            setOption("");
            setQuestion("");
        }else{
            if(question === ""){
                setErrorMessage("Insert a question");
            }else if((optionType === "radio" || optionType === "checkbox") && optionArray.length < 2) {
                setErrorMessage("Insert more that one option");
            }
        }
    }

    // function addToMainSurveyArray() {

    // }

    return (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

            <div className="px-5 pb-5 bg-white rounded-md h-14/15 w-14/15">
                <div className="h-1/20 flex justify-end my-1">
                    <button className="cursor-pointer text-red-900" onClick={() => setAddSurvey(false)} ><i class="fa-solid fa-xmark text-xl"></i></button>
                </div>
                <div className="flex gap-2 h-19/20 ">
                    <div className="p-2 border border-blue-400 bg-blue-200 rounded-lg h-full w-1/3 flex flex-col">
                        <p className="font-bold text-blue-900 text-2xl mb-5">Dashboard</p>
                        <div className="flex flex-col gap-5">
                            <div className="flex flex-col gap-1">
                                <label htmlFor="" className="text-blue-500 font-medium">Name of the Survey</label>
                                <input type="text" placeholder="Student Satisfaction Survey" className="w-full h-10 outline-none p-3 bg-blue-50 rounded-sm" />
                            </div>
                            <div className="">
                                <label htmlFor="" className="text-blue-500 font-medium">Questions -- {mainQuestions.length}</label>
                                <div className="h-70 border border-blue-400 rounded-md bg-blue-50  p-2 overflow-y-auto scrollbar-none">
                                    <div className="flex flex-col gap-1">
                                        {
                                            mainQuestions.map((qstn, index) =>
                                                <p className="text-blue-400 border border-blue-200 px-3 py-1 rounded-md bg-blue-100">{String(index + 1).padStart(2, "0")}{". "}{qstn.question}</p>
                                            )
                                        }
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="grow flex justify-end items-center flex-col gap-1">
                            <p className={`${mainQuestions.length > 0 ? "hidden" : "block"} italic text-red-600 text-sm`}>Add minimum 1 question to create this survay</p>
                            <button className="py-2 w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-blue-50 font-medium rounded-md cursor-pointer">Create Survey</button>
                        </div>
                    </div>
                    <div className="flex flex-col border p-2 border-blue-200 bg-blue-50 rounded-md h-full w-2/3">
                        <p className="font-bold text-blue-900 text-2xl mb-5">Add Questions</p>
                        <div className="h-1/2 w-full bg-blue-500 rounded-md p-5 flex flex-col gap-3">
                            <p className="font-bold text-blue-50 text-lg">{String(mainQuestions.length + 1).padStart(2, "0")}. {question}</p>
                            <div className="font-medium text-blue-200 pl-8 flex flex-col gap-2">
                                {
                                    optionType === "textArea" ?
                                        <div className="flex gap-5">
                                            <textarea placeHolder="type your answer here" readOnly name="" id="" className="w-full h-32 resize-none overflow-y-auto rounded-md bg-blue-50 outline-none p-2"></textarea>
                                        </div>
                                        :
                                        optionType === "text" ?
                                            <div className="flex gap-5">
                                                <input placeHolder="type your answer here" readOnly className="w-full h-10 rounded-md bg-blue-50  outline-none p-2" />
                                            </div>

                                            :
                                            optionArray.map((opt, index) => (
                                                <div key={index} className="flex gap-5">
                                                    <input className="" id={"q1-" + (index + 1)} type={optionType} name="q1" />
                                                    <label className="pb-1" htmlFor={"q1-" + (index + 1)} >{optionArray[index]}</label>
                                                </div>
                                            ))
                                }
                            </div>
                        </div>
                        <div>
                            <input type="text" onChange={(e) => setQuestion(e.target.value)} value={question} className="h-10 w-full outline-none mt-5 border border-blue-200 rounded-md p-2" placeholder="Insert your question here" />

                            <div className="flex my-2">
                                <input readOnly={!(optionType === "radio" || optionType === "checkbox")} placeholder=" Write your options here" value={option} onChange={(e) => setOption(e.target.value)} type="text" className="h-10 border border-blue-200 w-full rounded-md outline-none p-2 mr-2" />
                                <button disabled={!(optionType === "radio" || optionType === "checkbox")} onClick={addThisOption} className="cursor-pointer w-20 border rounded-l-md border-blue-200"><i class="text-blue-500 fa-solid fa-plus"></i></button>
                                <button disabled={!(optionType === "radio" || optionType === "checkbox")} onClick={() => optionArray.length > 0 && setOptionArray(optionArray.slice(0, -1))} className="cursor-pointer w-20 border rounded-r-md border-blue-200 mr-2"><i class="text-blue-500 fa-solid fa-minus"></i></button>
                                <div className="flex justify-end h-10 border border-blue-200 rounded-md">
                                    <select name="Answer type" id="" className="outline-none text-blue-500 text-sm" onChange={(e) => setOptionType(e.target.value)}>
                                        <option value="radio">Radio Button</option>
                                        <option value="checkbox">Check Box</option>
                                        <option value="text">Text</option>
                                        <option value="textArea">Text Area</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                        <div className="grow flex items-center">
                            <div className={`${errorMessage==="" ? "hidden" : "flex"} bg-red-50 border w-full py-3 border-red-300 rounded-md justify-center items-center shadow-red-400 shadow`} >
                                <p className="text-red-600 font-medium">{errorMessage}</p>
                            </div>
                        </div>  

                        <div className="flex items-start justify-end">
                            <button onClick={addMainQuestion} className="bg-blue-600 px-6 py-2 rounded-md font-medium text-blue-50 active:bg-blue-800 hover:bg-blue-700 cursor-pointer">Add Question</button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default AddSurvey;