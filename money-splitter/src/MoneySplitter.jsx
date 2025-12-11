import React, {useState} from 'react'
import "./MoneySplitter.css";

 export default function MoneySplitter(){
     const [amount, setAmount] = useState('')
     const [numOfPeople, setNumOfPeople] = useState('')
      const [result, setresult] = useState(null)


      function Calculate(){
        const totalAmount=  parseFloat(amount)
        const totalPeople = parseFloat(numOfPeople)
         if(totalAmount > 0 && totalPeople > 0){
            const afterSplit = totalAmount / totalPeople
            setresult(afterSplit.toFixed(2))
         } else{
            alert("Enter a valid input")
         }
      }

      function reset(){
        setAmount('');
        setNumOfPeople('');
        setresult(null);
      }

      return(
<div className="container-bg">
<div className="card-box">
    <h1 className='title'>Money Splitter</h1>
    <p className='subtitle'> Split bills easily!</p>

<div className='input-group'>
<label className='label'>Total Amount (Rs)</label>
<input
type='number'
value={amount}
onChange={(e)=> setAmount(e.target.value)}
placeholder='Enter amount (e.g., 100)'
className='input-box'
/>
</div>

<div className='input-group'>
<label className='label'>Number Of People</label>
<input
type='number'
value={numOfPeople}
onChange={(e)=> setNumOfPeople(e.target.value)}
placeholder='Enter Number of people'
className='input-box'
/>
</div>

<div className='button-group'>
    <button onClick={Calculate} className='btn-calc'>Calculate</button>
<button onClick={reset} className='btn-result'>Reset</button>
</div>

{result && (
    <div className='result-box'>
    <h2 className='result-title'>Result:</h2>
    <p className='result-amount'>Each person pays: Rs {result}</p>
    </div>
)}
</div>
</div>
      )

 }
