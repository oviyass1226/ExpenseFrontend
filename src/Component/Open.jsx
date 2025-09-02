import React from 'react'
import {Link} from 'react-router-dom'
function Open() {
  return (
    <div>
      <Link to={'/form'}><button>Open</button></Link>
    </div>
  )
}

export default Open