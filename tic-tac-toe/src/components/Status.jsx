import React from 'react'

function Status({winner, isXNext}){
    let statusText;
    if(winner){
        statusText =`Winner:${winner}`
    }else{
        statusText = `Next Player :${isXNext ? "X" : "O"}`;
    }
    return <h2>{statusText}</h2>
}

export default Status