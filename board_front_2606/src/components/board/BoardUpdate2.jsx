import React from 'react'
import './BoardInsert.css'
import { Link, useParams } from 'react-router-dom'

const BoardUpdate2 = ({ board, setBoard, onUpdate }) => {
  const { boardNo } = useParams();

  const changeValue = (e) => {
    setBoard({
      ...board,
      [e.target.name]: e.target.value
    });
  };

  const onSubmit = () => {
    console.log("@# BoardUpdate2 boardNo=>", boardNo);

    onUpdate(
      boardNo,
      board.boardTitle,
      board.boardName,
      board.boardContent
    );
  };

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
                <input
                  type='text'
                  className='form-input'
                  name='boardTitle'
                  value={board.boardTitle || ""}
                  onChange={changeValue}
                />
              </td>
            </tr>

            <tr>
              <td>작성자</td>
              <td>
                <input
                  type='text'
                  className='form-input'
                  name='boardName'
                  value={board.boardName || ""}
                  onChange={changeValue}
                />
              </td>
            </tr>

            <tr>
              <td colSpan={2}>
                <textarea
                  cols={40}
                  rows={10}
                  className='form-input'
                  name='boardContent'
                  value={board.boardContent || ""}
                  onChange={changeValue}
                />
              </td>
            </tr>
          </tbody>
        </table>

        <div className='btn_box'>
          <Link to="/boards" className='btn'>목록</Link>
          <button className='btn' onClick={onSubmit}>수정</button>
        </div>
      </div>
    </>
  )
}

export default BoardUpdate2