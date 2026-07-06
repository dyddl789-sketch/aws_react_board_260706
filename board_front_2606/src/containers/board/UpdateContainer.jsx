import React, { useEffect, useState } from 'react'
// import BoardUpdate from '../../components/board/BoardUpdate'
import BoardUpdate2 from '../../components/board/BoardUpdate2'
import { useNavigate, useParams } from 'react-router-dom'
import * as boards from '../../apis/boards'

const UpdateContainer = () => {
  const{boardNo} = useParams();
  const navigate = useNavigate();

      //state 설정
      const[board, setBoard] = useState([]);

      //게시글 한건
      const getBoard = async () =>{
        const response =  await boards.select(boardNo);
        const data = await response.data;
    
        // console.log(`@# data: ${data}`);
        console.log(data);
    
        setBoard(data);
      }
    
      useEffect(() => {
        getBoard();
      },[]);

    
      const onUpdate = async(boardNo, boardTitle, boardName, boardContent) =>{
        try{
        const response =  await boards.update(boardNo, boardTitle, boardName, boardContent);
        const data = await response.data;
    
        alert("수정 완료")
        console.log(data);     
        
        //게시글 목록 이동
        navigate("/boards");
        }catch(error){
          console.log(error);
        }
      }
  return (
    <>
    <div>UpdateContainer</div>
    {/* <BoardUpdate/> */}
    {/* <BoardUpdate board = {board} onUpdate={onUpdate}/> */}
    <BoardUpdate2 board = {board} onUpdate={onUpdate} setBoard={setBoard}/>
    </>
  )
}

export default UpdateContainer