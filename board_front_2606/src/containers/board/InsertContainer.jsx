import BoardInsert from '../../components/board/BoardInsert'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import * as boards from '../../apis/boards'

const InsertContainer = () => {
  const navigate = useNavigate();
      const onInsert = async(boardTitle, boardName, boardContent) =>{
        try{
        const response =  await boards.insert(boardTitle, boardName, boardContent);
        const data = await response.data;
    
        alert("등록 완료")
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
    <BoardInsert onInsert={onInsert}/>
    </>
  )
}

export default InsertContainer