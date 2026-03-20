import profile from "../assets/profile.jpeg";
import "./About.css";
function About() {
  return (
    <section id="about" className="section">
      
      <div className="Profile"><img src={profile} style={{borderRadius:"50%",marginTop:"10px"}}/>
      </div >
      <br></br>
      <h2>About Me</h2><br></br>
      <p>
        I am a BTech Student in Computer Science and Engineering at United Institute Of Technology, and I am a web developer skilled in HTML, CSS, JavaScript, and React ,SpringBoot.<br></br> I enjoy building responsive and user-friendly websites while continuously learning new technologies.<br></br> 
      </p>
    </section>
  );
}

export default About;