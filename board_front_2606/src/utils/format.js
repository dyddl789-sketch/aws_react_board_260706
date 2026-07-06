export const formatDate = (isoDateString) => {
    const date = new Date(isoDateString);

    //1.포멧 option 으로 지정하기
    // const options ={year:'numeric', month:'numeric', day:'numeric'
    //                           , hour:'numeric', minute:'numeric', second:'numeric'
    //                           , hour12:true, timeZone:'Asia/Seoul'
    // };

    //2.포멧 option 으로 지정하기
    const year = date.getFullYear();
    const month = date.getMonth()+1;
    const day = date.getDate();
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const  seconds = date.getSeconds();

    return `${year}-${month}-${day}${hours}:${minutes}:${seconds}`
}