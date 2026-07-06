import React, { useState } from 'react'
import './BoardInsert.css'
import {Link} from 'react-router-dom'

// const BoardInsert = () => {
const BoardInsert = ({onInsert}) => {
    const[boardTitle, setBoardTitle] = useState("");
    const[boardName, setBoardName] = useState("");
    const[boardContent, setBoardContent] = useState("");

    const chageBoardTitle = (e) => {setBoardTitle(e.target.value)};
    const chageBoardName = (e) => {setBoardName(e.target.value)};
    const chageBoardContent = (e) => {setBoardContent(e.target.value)};

    
    const onSubmit = () =>{
      console.log("@# BoardUpdate boardTitle=>", boardTitle);
      console.log("@# BoardUpdate boardName=>", boardName);
      console.log("@# BoardUpdate boardContent=>", boardContent);

      onInsert(boardTitle, boardName, boardContent);
    }
  return (
    <>
    <div>
        <h1 className='title'>게시글 수정</h1>
        <table>
            <tbody>
                <tr>
                    <td>제목</td>
                    <td>
                        <input type='text' className='form-input'  onChange={chageBoardTitle}/>
                    </td>
                </tr>
                <tr>
                    <td>작성자</td>
                    <td>
                        <input type='text' className='form-input'  onChange={chageBoardName}/>
                    </td>
                </tr>
                <tr>
                    <td colSpan={2}>
                        <textarea cols={40} rows={10} className='form-input'  onChange={chageBoardContent}></textarea>
                    </td>
                </tr>
            </tbody>
        </table>
        <div className='btn_box'>
            <Link to="/boards" className='btn'>목록</Link>
            <button className='btn' onClick={onSubmit}>등록</button>
        </div>
    </div>
    </>
  )
}

export default BoardInsert