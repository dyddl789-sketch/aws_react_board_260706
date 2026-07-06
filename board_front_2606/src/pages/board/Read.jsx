import React from 'react'
import ReadContainer from '../../containers/board/ReadContainer'
import { useParams } from 'react-router-dom'

const Read = () => {
    const{boardNo} = useParams();
  return (
    <>
    <div>Read</div>
    <h5>{boardNo}</h5>
    <ReadContainer/>
    </>
  )
}

export default Read