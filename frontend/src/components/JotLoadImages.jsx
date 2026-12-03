import React from 'react'
import JotFind from './JotFind'
import { CpuIcon } from 'lucide-react'

const JotLoadImages = ({text, setText, postQueryImages}) => {
  return (
    <div className="find-section flex items-center justify-center gap-3 ">
        <JotFind text={text} setText={setText}/>
        <button className="btn btn-ghost" onClick={postQueryImages} type="button">
            <CpuIcon className="size-5" />
            Load Jot Images
        </button>
    </div>
  )
}

export default JotLoadImages