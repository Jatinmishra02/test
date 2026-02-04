import React from 'react'

function ResetButton({onReset}){
    return(
        <button className='reset' onClick={onReset}>
            Reset Game
        </button>
    )

}
export default ResetButton