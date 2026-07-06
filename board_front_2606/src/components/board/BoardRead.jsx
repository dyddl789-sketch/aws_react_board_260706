import React from 'react'
import './BoardInsert.css'
import {Link, useParams} from 'react-router-dom'

// const BoardRead = () => {
const BoardRead = ({board}) => {
    const{boardNo} = useParams();
  return (
    <>
    {/* <div>BoardInsert</div> */}
    <div>
        <h1 className='title'>게시글 조회</h1>
        <h3>번호 : {boardNo}</h3>
        <table>
            <tbody>
                <tr>
                    <td>제목</td>
                    <td>
                        {/* <input type='text'/> */}
                        {/* BoardRead.jsx:17 You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set either `onChange` or `readOnly`. */}
                        {/* <input type='text' value={"제목1"} readOnly/> */}
                        <input type='text' className='form-input' value={board.boardTitle || ""} readOnly/>
                    </td>
                </tr>
                <tr>
                    <td>작성자</td>
                    <td>
                        {/* <input type='text'/> */}
                        {/* <input type='text' value={"작성자1"} readOnly/> */}
                        <input type='text' className='form-input' value={board.boardName || ""} readOnly/>
                    </td>
                </tr>
                <tr>
                    <td colSpan={2}>
                        {/* <textarea cols={40} rows={10}></textarea> */}
                        {/* <textarea cols={40} rows={10} value={"내용1"} readOnly></textarea> */}
                        <textarea cols={40} rows={10} className='form-input' value={board.boardContent} readOnly></textarea>
                    </td>
                </tr>
            </tbody>
        </table>
        <div className='btn_box'>
            <Link to="/boards" className='btn'>목록</Link>
            {/* <button className='btn'>수정</button> */}
            <Link to={`/boards/update/${boardNo}`} className='btn'>수정</Link>
            <Link to={`/boards/delete/${boardNo}`} className='btn'>삭제</Link>
        </div>
    </div>
    </>
  )
}

export default BoardRead