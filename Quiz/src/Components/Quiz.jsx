import React from 'react'
import './App.css'
import { useNavigate } from 'react-router-dom'

export var a = 0;  
export function Q1() {
  const navigate = useNavigate();

  function Qns1()
  {
a=a+1;
  }
  return (
    <div>
      
      <center>
        <h1>Quiz</h1><br/>
        <h2>1)Where do Eiffel tower locating?</h2><br/>
        <button className='Q1'>a) Sathy</button><br/><br/>
        <button className='Q1' onClick={Qns1}>b) Paris</button><br/><br/>
        <button className='Q1' >c) Washington D.C</button><br/><br/>
            <button className='Q1'>d) London</button><br/><br/><br/>
            <button className='Next' onClick={() => navigate('/Q2')}>Next →</button>
         
        </center>
        
    </div>
    
  )
}


export function Q2() {
  const navigate = useNavigate();
  
  function Qns2() {
    a=a+1;
  }
  return (
    <div>
      <center>
         <h1>Quiz</h1><br/>
      <h2>2)What gas do plants absorb during photosynthesis?</h2><br/>
      <button className='Q1'>a) Oxygen</button><br/><br/>
      <button className='Q1'  onClick={Qns2}>b) Carbon Dioxide</button><br/><br/>
      <button className=' Q1'>c) Nitrogen</button><br/><br/>
      <button className=' Q1'>d) Hydrogen</button><br/><br/><br/>
            <button className='Next' onClick={() => navigate('/Q3')}>Next →</button>
               <button className='Previous' onClick={() => navigate('/')}>← Previous</button>
      </center>
    </div>
    
  )
}

export function Q3() {
   const navigate = useNavigate();
  function Qns3()
  {
    a=a+1;
  }
  return (
    <div>
      <center>
         <h1>Quiz</h1><br/>
        <h2>3)What is 12×8÷4?</h2><br/>
         <button className=' Q1'>a) 16</button><br/><br/>
          <button className=' Q1'>b) 20</button><br/><br/>
           <button className=' Q1' onClick={Qns3}>c) 24</button><br/><br/>
            <button className=' Q1'>d) 32</button><br/><br/><br/>
              <button className='Next'  onClick={() => navigate('/Q4')}>Next →</button>
                 <button className='Previous'  onClick={() => navigate('/Q2')}>← Previous</button>
      </center>
    </div>
  )
}

export  function Q4() {
   const navigate = useNavigate();
  function Qns4()
  {
    a=a+1;
  }
  return (
    <div>
       <center>
         <h1>Quiz</h1><br/>
        <h2>4) What does “AI” stand for?</h2><br/>
         <button className='Q1'>a) Automatic Intelligence</button><br/><br/>
          <button className='Q1'  onClick={Qns4}>b) Artificial Intelligence</button><br/><br/>
           <button className='Q1'>c) Advanced Integration</button><br/><br/>
            <button className='Q1'>d) Applied Information</button><br/><br/><br/>
               <button className='Next'  onClick={() => navigate('/Q5')}>Next →</button>
                 <button className='Previous'  onClick={() => navigate('/Q3')}>← Previous</button>
      </center>
    </div>
  )
}

export function Q5() {
   const navigate = useNavigate();
  function Qns5()
  {
    a=a+1;
  }
  return (
    <div>
      <center>
         <h1>Quiz</h1><br/>
        <h2>5) What has keys but can’t open locks?</h2><br/>
         <button className='Q1'>a) A map</button><br/><br/>
          <button className='Q1'>b) A keyboard</button><br/><br/>
           <button className='Q1'  onClick={Qns5}>c) A piano</button><br/><br/>
            <button className='Q1'>d) A code</button><br/><br/><br/>
             <button className='Next'  onClick={() => navigate('/Q6')}>Next →</button>
                <button className='Previous'  onClick={() => navigate('/Q4')}>← Previous</button>
      </center>
    </div>
  )
}


export function Q6() {
    const navigate = useNavigate();
  function Qns6()
  {
    a=a+1;
  }
  return (
    <div> 
      <center>
        <h1>Quiz</h1><br/>
        <h2>6) Which country won the FIFA World Cup in 2022?</h2><br/>
        <button className='Q1'>a) Brazil</button><br/><br/>
        <button className='Q1'>b) France</button><br/><br/>
        <button className='Q1' onClick={Qns6}>c) Argentina</button><br/><br/>
        <button className='Q1'>d) Germany</button><br/><br/><br/>
        <button className='Next' onClick={() => navigate('/Q7')}>Next →</button>
        <button className='Previous' onClick={() => navigate('/Q5')}>← Previous</button>
      </center>
    </div>
  )
}

export function Q7() {
    const navigate = useNavigate();
    function Qns7() {
        a=a+1;
    }
    return (
        <div>
            <center>
                <h1>Quiz</h1><br/>
                <h2>7) Which planet is known as the Red Planet?</h2><br/>
                <button className='Q1'>a) Venus</button><br/><br/>
                <button className='Q1'>b) Jupiter</button><br/><br/>
                <button className='Q1' onClick={Qns7}>c) Mars</button><br/><br/>
                <button className='Q1'>d) Saturn</button><br/><br/><br/>
                <button className='Next' onClick={() => navigate('/Q8')}>Next →</button>
                <button className='Previous' onClick={() => navigate('/Q6')}>← Previous</button>
            </center>
        </div>
    )
}

export function Q8() {
    const navigate = useNavigate();
    function Qns8() {
        a=a+1;
    }
    return (
        <div>
            <center>
                <h1>Quiz</h1><br/>
                <h2>8) What is the largest organ in the human body?</h2><br/>
                <button className='Q1' onClick={Qns8}>a) Skin</button><br/><br/>
                <button className='Q1'>b) Heart</button><br/><br/>
                <button className='Q1'>c) Liver</button><br/><br/>
                <button className='Q1'>d) Brain</button><br/><br/><br/>
                <button className='Next' onClick={() => navigate('/Q9')}>Next →</button>
                <button className='Previous' onClick={() => navigate('/Q7')}>← Previous</button>
            </center>
        </div>
    )
}

export function Q9() {
    const navigate = useNavigate();
    function Qns9() {
        a=a+1;
    }
    return (
        <div>
            <center>
                <h1>Quiz</h1><br/>
                <h2>9) Which programming language is known as the "mother of all languages"?</h2><br/>
                <button className='Q1'>a) Python</button><br/><br/>
                <button className='Q1'>b) Java</button><br/><br/>
                <button className='Q1' onClick={Qns9}>c) C</button><br/><br/>
                <button className='Q1'>d) JavaScript</button><br/><br/><br/>
                <button className='Next' onClick={() => navigate('/Q10')}>Next →</button>
                <button className='Previous' onClick={() => navigate('/Q8')}>← Previous</button>
            </center>
        </div>
    )
}

export function Q10() {
    const navigate = useNavigate();
    function Qns10() {
        a=a+1;
    }
    return (
        <div>
            <center>
                <h1>Quiz</h1><br/>
                <h2>10) What is the chemical symbol for Gold?</h2><br/>
                <button className='Q1'>a) Ag</button><br/><br/>
                <button className='Q1' onClick={Qns10}>b) Au</button><br/><br/>
                <button className='Q1'>c) Fe</button><br/><br/>
                <button className='Q1'>d) Cu</button><br/><br/><br/>
                <button className='Next' onClick={() => navigate('/Result')}>Finish test</button>
                <button className='Previous' onClick={() => navigate('/Q9')}>← Previous</button>
            </center>
        </div>
    )
}



