function ProgressBar({ percentage }) {
    console.log(percentage);
    return (
        <div className="bg-white border border-green-400 rounded-sm h-6 w-50 flex items-center px-2 gap-2">
            <div className="w-6/7 rounded-full h-2 bg-gray-200 overflow-hidden">
                <div className={`h-full w-[] bg-green-500 rounded-full`} style={{ width : `${percentage}%`}}></div>
            </div>
            <p className="w-1/7 text-sm pb-1 font-medium text-green-700">{percentage}%</p>
        </div>
    )
}

export default ProgressBar