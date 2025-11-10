import './Quizz.css'
import { data } from './data.js';
import React, { useState ,useRef} from 'react'



 export const Quizz = () => {

  let [index,setindex]=useState(0)
  
  let [question,setquestion]=useState(data[index])
  let [lock,setlock]=useState(false)
  let [score,setscore]=useState(0)
  let [result,setresult]=useState()


  let option1=useRef(null);
  let option2=useRef(null);
  let option3=useRef(null);
  let option4=useRef(null);

  let optionarray=[option1,option2,option3,option4];

  const checkans=(e,ans)=>{
    if(lock ===false)
    {

       if(question.ans===ans)
    {
      e.target.classList.add("correct")
      setlock(true)
      setscore(pre=>pre+1)

  }
  else{
    e.target.classList.add("wrong")
     setlock(true)
     optionarray[question.ans-1].current.classList.add("correct")
  }
    }

   
}


    // next button

const next=()=>{

if (lock===true)
{
   if(index===data.length-1)
   {
    setresult(true)
    return 0;
   }

  setindex(++index);
  setquestion(data[index]);
  setlock(false)
  optionarray.map((option)=>option.current.classList.remove("wrong"))
  optionarray.map((option)=>option.current.classList.remove("correct"))
  return null;
}
}
      // reset-button

const reset=()=>{
  setindex(0)
  setquestion(data[0])
  setscore(0)
  setlock(false)
  setresult(false)
}



  return (
   <>
    <div className='container'>
      <h1>Quiz App</h1>
      <hr sytle={{width:20}}/>
      {result?<></>:<><h2> {index+1}. {question.question}</h2>
   
        <ul>
        < li ref={option1} onClick={(e)=>{checkans(e,1)}} >{question.option1}</li>
        <li  ref={option2} onClick={(e)=>{checkans(e,2)}}>{question.option2}</li>
        <li ref={option3} onClick={(e)=>{checkans(e,3)}}>{question.option3}</li>
        <li ref={option4} onClick={(e)=>{checkans(e,4)}}>{question.option4}</li>
      </ul>
      
     <div>  <button className='btn'onClick={next}>Next</button></div>
      <div className='index'>  {index+1} of {data.length} questions </div>
   
   </>}

   {result?<> <h2>You Scored {score} out of {data.length}</h2>
   <button className='btn' onClick={reset}>Reset</button>  </>:<></>}

   
    </div>
   </>
  )
}

export default Quizz;
