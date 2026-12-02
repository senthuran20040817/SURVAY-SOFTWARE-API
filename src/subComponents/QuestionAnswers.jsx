function QuestionAnswers({ questionNo, questionObj }) {
    const optionArray = questionObj.optionObjArray;

    return (
        <>
            <p className="font-bold text-blue-600 text-xl">{String(questionNo).padStart(2, "0")}. {questionObj.questionObj.questionText}</p>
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
        </>
    )
}

export default QuestionAnswers;