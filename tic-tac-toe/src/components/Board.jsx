import React from 'react'
import { useState } from 'react'
import Square from './Square'
import Status from './Status'
import ResetButton from './ResetButton'


const initialBoard = Array(9).fill(null);
function Board(){
    const [board, setBoard] = useState(initialBoard);
    const [isXNext, setIsXNext] = useState(true);

    const winner = calculationwinner(board);
    const handleClick = (index)=>{
        if(board[index] || winner ) return ;
        const updatedBoard = [...board];
        updatedBoard[index] = isXNext ? "X" : "O";

        setBoard(updatedBoard);
        setIsXNext(!isXNext);
    };
    const resetGame = ()=>{
        setBoard(initialBoard);
        setIsXNext(true);
    };
    return(
        <>
        <Status winner={winner} isXNext={isXNext}/>
        <div className='board'>
            {board.map((value,index)=>(
                <Square
                key={index}
                value={value}
                onClick={()=> handleClick(index)}
                />
            ))}
        </div>
        <ResetButton onReset ={resetGame}/>
        </>
    )
}

export default Board;


//Game Logic

function calculationwinner(squares){
    const winningLines =[
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];
    for (let [a,b,c] of winningLines){
        if(
            squares[a] &&
            squares[a] === squares[b] &&
            squares[a] === squares[c]
        ){
            return squares[a];
        }
    }
    return null;
}



