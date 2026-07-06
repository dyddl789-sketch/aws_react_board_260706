import Axios from 'axios'

//기본 URL 설정
Axios.defaults.baseURL="/api"

//목록
export const list = () => Axios.get("/boards");

//조회
export const select = (boardNo) => Axios.get(`/boards/${boardNo}`);

//수정
// export const update = (boardNo, boardTitle, boardName, boardContent) => Axios.put(`/boards/${boardNo, boardTitle, boardName, boardContent}`);
export const update = (boardNo, boardTitle, boardName, boardContent) => Axios.put("/boards",{boardNo, boardTitle, boardName, boardContent});

//등록
// export const insert = (boardTitle, boardName, boardContent) => Axios.post(`/boards/${boardTitle, boardName, boardContent}`);
export const insert = (boardTitle, boardName, boardContent) => Axios.post("/boards",{boardTitle, boardName, boardContent});

//삭제
export const remove = (boardNo) => Axios.delete(`/boards/${boardNo}`);


