import React from 'react'
import{Link} from'react-router-dom'
import'./BoardList.css'
import * as format from '../../utils/format'

//const BoardList = () => {
const BoardList = ({boardList}) => {
    console.log("@# BoardList boardList =>", boardList);

    // const boardList=[
    //     {no:1, title:"게시글제목1", writer:"작성자1", createdAt:"2026-02-02 11:11:11"},
    //     {no:2, title:"게시글제목2", writer:"작성자2", createdAt:"2026-02-02 11:11:11"},
    //     {no:3, title:"게시글제목3", writer:"작성자3", createdAt:"2026-02-02 11:11:11"},
    //     {no:4, title:"게시글제목4", writer:"작성자4", createdAt:"2026-02-02 11:11:11"},
    //     {no:5, title:"게시글제목5", writer:"작성자5", createdAt:"2026-02-02 11:11:11"},
    // ];

  return (
    // <div>BoardList</div>
    <div>
        {/* <Link to="/boards/insert">글쓰기</Link> */}
        <Link to="/boards/insert" className='btn'>글쓰기</Link>

        <table border={1}>
            <thead>
                <tr>
                    <th>번호</th>
                    <th>제목</th>
                    <th>작성자</th>
                    <th>등록일자</th>
                </tr>
            </thead>
            <tbody>
                {/* <tr>
                    <td>1</td>
                    <td>게시글 제목</td>
                    <td>작성자</td>
                    <td>2026-03-03 11:11:11</td>
                </tr> */}
                {
                    boardList.map((board)=>{
                        return(
                            //BoardList.jsx:38 Each child in a list should have a unique "key" prop.Check the render method of `BoardList`. 
                            // <tr key={board.no}>
                            //     <td align='center'>{board.no}</td>
                            //     {/* <td align='left'>{board.title}</td> */}
                            //     <td align='left'>
                            //         <Link to={`/boards/${board.no}`}>
                            //             {board.title}
                            //         </Link>
                            //     </td>
                            //     <td align='center'>{board.writer}</td>
                            //     <td align='center'>{board.createdAt}</td>
                            // </tr>
                            <tr key={board.boardNo}>
                                <td align='center'>{board.boardNo}</td>
                                <td align='left'>
                                    <Link to={`/boards/${board.boardNo}`}>
                                        {board.boardTitle}
                                    </Link>
                                </td>
                                <td align='center'>{board.boardName}</td>
                                {/* <td align='center'>{board.boardDate}</td> */}
                                <td align='center'>{format.formatDate(board.boardDate)}</td>
                            </tr>
                        )
                    })
                }
            </tbody>
        </table>
    </div>
  )
}

export default BoardList