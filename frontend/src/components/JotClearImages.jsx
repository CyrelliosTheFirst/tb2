import React from 'react'
import JotFind from './JotFind'
import { AxeIcon, BanIcon, BugIcon, CpuIcon } from 'lucide-react'

const JotClearImages = ({text, setText, deleteImages}) => {
  return (
    <div className="find-section flex items-center justify-center gap-3 ">        
        <button className="btn btn-ghost" onClick={deleteImages} type="button">
            <BanIcon className="size-5" />
            Clear Jot Images
        </button>
    </div>
  )
}

export default JotClearImages