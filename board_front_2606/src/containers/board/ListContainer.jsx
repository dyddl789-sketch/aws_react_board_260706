import React, { useEffect, useState } from 'react'
import BoardList from '../../components/board/BoardList'
import * as boards from '../../apis/boards'

const ListContainer = () => {
  //state 설정
  const[boardList, setBoardList] = useState([]);

  //게시글 목록
  const getList = async () =>{
    const response =  await boards.list();
    const data = await response.data;

    console.log(`@# data: ${data}`);

    setBoardList(data);
  }

  useEffect(() => {
    getList();
  },[]);

  return (
    <>
        <div>ListContainer</div>
        {/* <BoardList/> */}
        <BoardList boardList={boardList}/>
    </>
  )
}

export default ListContainer