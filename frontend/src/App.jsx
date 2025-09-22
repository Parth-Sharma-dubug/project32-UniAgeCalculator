/* eslint-disable no-unused-vars */
/* eslint-disable no-empty */
// import { useState } from 'react'
import { useState } from 'react'
import './App.css'


function App() {
  
  const [Pages,SetPages]=useState(0);
  const [DOB,SetDOB]=useState("2004-11-23");
  const [Planet,SetPlanet]=useState(3)
  const [Age,SetAge]=useState(0);

  const AgeCalculator=()=>{
    let result=0;
    let todayDate=new Date();
    let dayOnEarth=((todayDate.getFullYear()-Number(""+DOB[0]+DOB[1]+DOB[2]+DOB[3]))*365.242190+Math.abs(todayDate.getMonth()-Number(DOB[5]+DOB[6]))*30+Math.abs(todayDate.getDate()-Number(""+DOB[8]+DOB[9])))-30;
    console.log(`Planet: ${Planet}`);
    if(Planet==1){
      result=dayOnEarth/88;
    }else if(Planet==2){
      result=dayOnEarth/225;
    }else if(Planet==3){
      result=dayOnEarth/365.3;
    }else if(Planet==4){
      result=dayOnEarth/687;
    }else if(Planet==5){
      result=dayOnEarth/4333;
    }else if(Planet==6){
      result=dayOnEarth/10759;
    }else if(Planet==7){
      result=dayOnEarth/30687;
    }else{
      result=dayOnEarth/60190;
    }
    SetAge(Math.floor(result));
  }
  
  function P1(){
    return <div id='P1Container'>
        <div className='p1-heading'>
          <h1>Universe Age Calculator</h1>
        </div>
        <form>
              <input type="date" className="dob" name="dob" id="dob" placeholder="DOB" required/>
              <button onClick={()=>{
                const tempDate=(String(document.getElementById("dob").value));
                SetDOB(tempDate);
                SetPages((Pages+1)%3);
              }}>Calculate</button>
        </form>
      </div>
  }
  
  function P2(){
    return <div id="P2Container">
        <div className='p2-heading'>
        <h1>Select Your Planet</h1>
        </div>
        <div id="planetContainer">
            <img src="/mercury.png" className="planets" alt="mercury" onClick={()=>{
              SetPlanet(1);
              SetPages((Pages+1)%3);
            }}/>
            <img src="/venus.jpg" className="planets" alt="venus" onClick={()=>{
              SetPlanet(2);
              SetPages((Pages+1)%3);
            }}/>
            <img src="earth.jpg" className="planets" alt="earth" onClick={()=>{
              SetPlanet(3);
              SetPages((Pages+1)%3);
            }}/>
            <img src="mars.webp" className="planets" alt="mars" onClick={()=>{
              SetPlanet(4);
              SetPages((Pages+1)%3);
            }}/>
            <img src="jupiter.jpg" className="planets" alt="jupiter" onClick={()=>{
              SetPlanet(5);
              SetPages((Pages+1)%3);
            }}/>
            <img src="saturn.jpg" className="planets" alt="saturn" onClick={()=>{
              SetPlanet(6);
              SetPages((Pages+1)%3);
            }}/>
            <img src="uranus.jpg" className="planets" alt="uranus" onClick={()=>{
              SetPlanet(7);
              SetPages((Pages+1)%3);
            }}/>
            <img src="neptune.jpg" className="planets" alt="neptune" onClick={()=>{
              SetPlanet(8);
              SetPages((Pages+1)%3);
            }}/>
        </div>
      </div>
  }
  
  function P3(){
    AgeCalculator();
    return <div id="P3Container">
        <span id="youAre">YOU ARE</span><h2 id="result">{Age}</h2>
    </div>
  }

  if(Pages===0)return <P1/>
  else if(Pages===1)return <P2/>
  else return (
    <P3/>
  )
}

export default App
