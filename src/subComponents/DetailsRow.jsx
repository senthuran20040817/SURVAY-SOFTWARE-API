function DetailsRow( {no, serveyId, name, userId, createTime, endTime, isActive} ) {
    return (
        <div className={`shrink-0 h-10 font-mono px-3 flex text-blue-500 text-md w-full ${no%2===1 ? "bg-blue-50" : "bg-blue-100"}`}>
            <div className="w-1/12 h-full flex items-center ">
                <p>{no}</p>
            </div>
            <div className="w-1/12 h-full flex items-center">
                <p>{serveyId}</p>
            </div>
            <div className="w-3/12 h-full flex items-center font-bold">
                <p>{name}</p>
            </div>
            <div className="w-1/12 h-full flex items-center justify-center">
                <p>{userId}</p>
            </div>
            <div className="w-2/12 h-full flex items-center justify-center">
                <p>{createTime.slice(0,10) + " "+ createTime.slice(11,19)}</p>
            </div>
            <div className="w-2/12 h-full flex items-center justify-center">
                <p>{endTime.slice(0,10) + " "+ endTime.slice(11,19)}</p>
            </div>
            <div className="w-1/12 h-full flex items-center justify-center">
                <p>{isActive ? "true" : "false"}</p>
            </div>
            <div className="w-1/12 h-full flex items-center justify-center">
                <button><i class="fa-regular fa-pen-to-square"></i></button>
            </div>
        </div> 
    )
}

export default DetailsRow