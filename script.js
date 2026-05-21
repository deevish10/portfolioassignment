const skills = [
  {
    name:"Prompt Engineering",
    level:"EXPERT",
    width:"95%"
  },

  {
    name:"Python",
    level:"ADVANCED",
    width:"80%"
  },

  {
    name:"AI / ML",
    level:"ADVANCED",
    width:"75%"
  },

  {
    name:"JavaScript",
    level:"INTERMEDIATE",
    width:"60%"
  },

  {
    name:"HTML/CSS",
    level:"ADVANCED",
    width:"85%"
  },

  {
    name:"QR / Networking",
    level:"INTERMEDIATE",
    width:"55%"
  },

  {
    name:"Data Analysis",
    level:"INTERMEDIATE",
    width:"50%"
  },

  {
    name:"Git & GitHub",
    level:"ADVANCED",
    width:"78%"
  }
];

const projects = [

  {
    name:"Blood Donation App using AI",
    tech:"AI, Python, React",
    year:2024
  },

  {
    name:"File Sharing PC To Mobile via QR Code",
    tech:"Python, QR Code, Flask",
    year:2024
  },

  {
    name:"Smart Bus Crowd Prediction",
    tech:"Python, ML, IoT",
    year:2024
  }

];

const skillContainer =
document.getElementById("skillsGrid");

skills.forEach(skill=>{

  skillContainer.innerHTML += `

  <div class="skill-card">

    <h3>${skill.name}</h3>

    <p class="skill-level">${skill.level}</p>

    <div class="progress">
      <div style="width:${skill.width}"></div>
    </div>

  </div>

  `;

});

const table =
document.getElementById("projectTable");

projects.forEach((project,index)=>{

  table.innerHTML += `

  <tr>

    <td>${index+1}</td>

    <td>${project.name}</td>

    <td>${project.tech}</td>

    <td>${project.year}</td>

    <td>View</td>

  </tr>

  `;

});