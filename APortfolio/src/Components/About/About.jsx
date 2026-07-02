import React from 'react'
import "./About.css"
import Card from '../Card/Card'
import mern from '../../assets/mern.png'
import java from '../../assets/java.png'
import dsa from '../../assets/dsa.png'

function About() {
  return (
  <div id="about">
<div className="leftabout">
<div className="circle-line">
  <div className="circle"></div>
  <div className="line"></div>
  <div className="circle"></div>
  <div className="line"></div>
  <div className="circle"></div>
</div>
<div className="aboutdetails">
  <div className="personalinfo">
    <h1>PERSONAL INFO</h1>
      <ul>
        <li>
          <span>NAME</span> : Dev raj
        </li>
        <li>
          <span>AGE</span> : 20 years
        </li>
        <li>
          <span>GENDER</span> : Male
        </li>
        <li>
          <span>LANGUAGE KNOWN</span> : Hindi,English
        </li>
      </ul>
  </div>
  <div className="Education">
    <h1>EDUCATION</h1>
      <ul>
        <li>
          <span>DEGREE</span> : B-TECH
        </li>
        <li>
          <span>BRANCH</span> : COMPUTER SCIENCE & ENGINEERING
        </li>
        <li>
          <span>CGPA</span> : 8.4
        </li>
      </ul>
  </div>
  <div className="Skills">
    <h1>SKILLS</h1>
      <ul>
        <li>System Designing</li>
        <li>DSA</li>
        <li>Prompt Engineering</li>
        <li>Game Development</li>
      </ul>
  </div>
</div>
</div>
<div className="rightabout">
<Card title="Mern Stack Webdeveloper" image={mern}/>
<Card title="JAVA" image={java}/>
<Card title="DSA" image={dsa}/>
</div>
  </div>
  )
}

export default About
