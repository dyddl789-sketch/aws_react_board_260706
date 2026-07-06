import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import * as boards from '../../apis/boards'
import BoardDelete from '../../components/board/BoardDelete'

const DeleteContainer = () => {
  const{boardNo} = useParams();
  const navigate = useNavigate();

      //state 설정
      const[board, setBoard] = useState([]);

      //게시글 한건
      const getBoard = async () =>{
        // console.log(`@# DeleteContainer`)

        const response =  await boards.select(boardNo);
        const data = await response.data;
    
        // console.log(`@# data: ${data}`);
        console.log(data);
    
        setBoard(data);
      }
    
      useEffect(() => {
        getBoard();
      },[]);

    
      const onDelete = async(boardNo) =>{
        try{
        const response =  await boards.remove(boardNo);
        const data = await response.data;
    
        alert("삭제 완료")
        console.log(data);     
        
        //게시글 목록 이동
        navigate("/boards");
        }catch(error){
          console.log(error);
        }
      }
  return (
    <>
    <div>DeleteContainer</div>
    {/* <BoardUpdate/> */}
    <BoardDelete board = {board} onDelete={onDelete}/>
    {/* <BoardUpdate2 board = {board} onUpdate={onUpdate} setBoard={setBoard}/> */}
    </>
  )
}

export default DeleteContainer