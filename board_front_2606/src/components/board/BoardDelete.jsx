import React, { useEffect, useState } from 'react'
import './BoardInsert.css'
import {Link, useParams} from 'react-router-dom'

// const BoardDelete = () => {
const BoardDelete = ({board, onDelete}) => {
    const{boardNo} = useParams();

    const[boardTitle, setBoardTitle] = useState(board.boardTitle);
    const[boardName, setBoardName] = useState(board.boardName);
    const[boardContent, setBoardContent] = useState(board.boardContent);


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
      const check = window.confirm("정말로 삭제하시겠습니까?");

      if (check) {
        onDelete(boardNo)
      }
    }
  return (
    <>
    <div>
        <h1 className='title'>게시글 삭제</h1>
        <h3>번호 : {boardNo}</h3>
        <table>
            <tbody>
                <tr>
                    <td>제목</td>
                    <td>
                        <input type='text' className='form-input' value={board.boardTitle} readOnly/>
                    </td>
                </tr>
                <tr>
                    <td>작성자</td>
                    <td>
                        <input type='text' className='form-input' value={board.boardName} readOnly/>                    
                    </td>
                </tr>
                <tr>
                    <td colSpan={2}>
                        <textarea cols={40} rows={10} className='form-input' value={board.boardContent} readOnly></textarea>
                    </td>
                </tr>
            </tbody>
        </table>
        <div className='btn_box'>
            <Link to="/boards" className='btn'>목록</Link>
            <button className='btn' onClick={onSubmit}>삭제</button>
        </div>
    </div>
    </>
  )
}

export default BoardDelete