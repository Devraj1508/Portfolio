import React from 'react'
import Card from '../Card/Card'
import "./Projects.css"
import va from "../../assets/va.png"
import fw from "../../assets/fw.png"
import cb from "../../assets/cb.png"
import br from "../../assets/br.png"
import tti from "../../assets/tti.png"
import ise from "../../assets/ise.png"

function Projects() {
  return (
   <div id="projects">
        <h1 id="para">2+ YEARS EXPERIENCED IN SYSTEM DESIGNING</h1>
        <div className="slider">
<Card title="VIRTUAL ASSISTANT" image={va}/>
<Card title="AI POWERED FITNESS WEBSITE" image={fw}/>
<Card title="AI CHATBOT" image={cb}/>
<Card title="AI BACKGROUD REMOVER" image={br}/>
<Card title="AI TEXT IMAGE" image={tti}/>
<Card title="IMAGE SEARCH ENGINE" image={ise}/>
        </div>
   </div>
  )
}

export default Projects
