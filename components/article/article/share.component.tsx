import { faShare } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

const Share = () => {
  return (
    <div className='flex items-center gap-3 my-8'>
      <FontAwesomeIcon icon={faShare} />
      Share
    </div>
  )
}

export default Share
