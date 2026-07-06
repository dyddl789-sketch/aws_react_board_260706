import React, { useEffect, useState } from 'react'
import BoardRead from '../../components/board/BoardRead'
import * as boards from '../../apis/boards'
import { useParams } from 'react-router-dom';

const ReadContainer = () => {
    const{boardNo} = useParams();

    //state 설정
    const[board, setBoard] = useState([]);
  
    //게시글 한건
    const getBoard = async () =>{
      const response =  await boards.select(boardNo);
      const data = await response.data;
  
      console.log(`@# data: ${data}`);
  
      setBoard(data);
    }
  
    useEffect(() => {
      getBoard();
    },[]);
  return (
    <>
        <div>ReadContainer</div>
        {/* <BoardRead/> */}
        <BoardRead board={board}/>
    </>
  )
}

export default ReadContainer