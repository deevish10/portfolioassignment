interface Skill{

  name:string;

  level:string;

  width:string;

}

interface Project{

  name:string;

  tech:string;

  year:number;

}

const studentName:string =
"Deepak Vishakan KM";

const cgpa:number = 8.3;

const totalProjects:number = 3;

function calculateProfile():number{

  let score:number = 70;

  score += totalProjects * 10;

  return score;

}

console.log(studentName);

console.log(cgpa);

console.log(calculateProfile());