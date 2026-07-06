import React, { useEffect, useState } from 'react'
import './BoardInsert.css'
import {Link, useParams} from 'react-router-dom'

// const BoardUpdate = () => {
const BoardUpdate = ({board, onUpdate}) => {
    const{boardNo} = useParams();

    const[boardTitle, setBoardTitle] = useState(board.boardTitle);
    const[boardName, setBoardName] = useState(board.boardName);
    const[boardContent, setBoardContent] = useState(board.boardContent);

    const chageBoardTitle = (e) => {setBoardTitle(e.target.value)};
    const chageBoardName = (e) => {setBoardName(e.target.value)};
    const chageBoardContent = (e) => {setBoardContent(e.target.value)};

    useEffect(() =>{
      console.log("@# BoardUpdate board=>", board);
      
      if(board){
        setBoardTitle(board.boardTitle);
        setBoardName(board.boardName);
        setBoardContent(board.boardContent);
      }
    },[board]);
    
    const onSubmit = () =>{
      console.log("@# BoardUpdate boardNo=>", boardNo);
      console.log("@# BoardUpdate boardTitle=>", boardTitle);
      console.log("@# BoardUpdate boardName=>", boardName);
      console.log("@# BoardUpdate boardContent=>", boardContent);

      onUpdate(boardNo, boardTitle, boardName, boardContent);
    }
  return (
    <>
    <div>
        <h1 className='title'>게시글 수정</h1>
        <h3>번호 : {boardNo}</h3>
        <table>
            <tbody>
                <tr>
                    <td>제목</td>
                    <td>
                        {/* <input type='text' value={board.boardTitle} readOnly/> */}
                        {/* <input type='text' className='form-input' value={board.boardTitle || ""} onChange={chageBoardTitle}/> */}
                        <input type='text' className='form-input' value={boardTitle} onChange={chageBoardTitle}/>
                    </td>
                </tr>
                <tr>
                    <td>작성자</td>
                    <td>
                        {/* <input type='text' value={board.boardName} readOnly/> */}
                        {/* <input type='text' className='form-input' value={board.boardName || ""} onChange={chageBoardName}/> */}
                        <input type='text' className='form-input' value={boardName} onChange={chageBoardName}/>
                    </td>
                </tr>
                <tr>
                    <td colSpan={2}>
                        {/* <textarea cols={40} rows={10} value={board.boardContent} readOnly></textarea> */}
                        {/* <textarea cols={40} rows={10} className='form-input' value={board.boardContent || ""} onChange={chageBoardContent}></textarea> */}
                        <textarea cols={40} rows={10} className='form-input' value={boardContent} onChange={chageBoardContent}></textarea>
                    </td>
                </tr>
            </tbody>
        </table>
        <div className='btn_box'>
            <Link to="/boards" className='btn'>목록</Link>
            {/* <Link to={`/boards/update/${boardNo}`} className='btn'>수정</Link> */}
            <button className='btn' onClick={onSubmit}>수정</button>
        </div>
    </div>
    </>
  )
}

export default BoardUpdate