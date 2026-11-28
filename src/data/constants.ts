// Skills and Experience data
export enum SkillNames { JS="js",TS="ts",HTML="html",CSS="css",REACT="react",NEXTJS="nextjs",TAILWIND="tailwind",NODEJS="nodejs",EXPRESS="express",POSTGRES="postgres",MONGODB="mongodb",GIT="git",GITHUB="github",DOCKER="docker",VERCEL="vercel",LINUX="linux",LARAVEL="laravel",PYTHON="python",DOTNET="dotnet",SOCKETIO="socketio",REDIS="redis",SQLITE="sqlite",CSHARP="csharp",PHP="php",PRETTIER="prettier",AWS="aws",FIREBASE="firebase",ANGULAR="angular",BOOTSTRAP="bootstrap",PHOTOSHOP="photoshop",ILLUSTRATOR="illustrator",FIGMA="figma",CORELDRAW="coreldraw" }
export type Skill={id:number;name:string;label:string;shortDescription:string;color:string;icon:string};
const makeSkill=(id:number,name:string,label:string,color:string,icon:string):Skill=>({id,name,label,color,icon,shortDescription:label+" — project experience"});
export const SKILLS:Record<SkillNames,Skill>={
 [SkillNames.JS]:makeSkill(1,"js","JavaScript","#f0db4f","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"),
 [SkillNames.TS]:makeSkill(2,"ts","TypeScript","#007acc","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg"),
 [SkillNames.HTML]:makeSkill(3,"html","HTML5","#e34c26","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg"),
 [SkillNames.CSS]:makeSkill(4,"css","CSS3","#563d7c","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg"),
 [SkillNames.REACT]:makeSkill(5,"react","React","#61dafb","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"),
 [SkillNames.NEXTJS]:makeSkill(6,"nextjs","Next.js","#fff","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg"),
 [SkillNames.TAILWIND]:makeSkill(7,"tailwind","Tailwind CSS","#38bdf8","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg"),
 [SkillNames.NODEJS]:makeSkill(8,"nodejs","Node.js","#6cc24a","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"),
 [SkillNames.EXPRESS]:makeSkill(9,"express","Express.js","#fff","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg"),
 [SkillNames.POSTGRES]:makeSkill(10,"postgres","PostgreSQL","#336791","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg"),
 [SkillNames.MONGODB]:makeSkill(11,"mongodb","MongoDB","#4db33d","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg"),
 [SkillNames.GIT]:makeSkill(12,"git","Git","#f1502f","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg"),
 [SkillNames.GITHUB]:makeSkill(13,"github","GitHub","#fff","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"),
 [SkillNames.DOCKER]:makeSkill(14,"docker","Docker","#2496ed","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg"),
 [SkillNames.VERCEL]:makeSkill(15,"vercel","Vercel","#fff","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg"),
 [SkillNames.LINUX]:makeSkill(16,"linux","Linux","#fff","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg"),
 [SkillNames.LARAVEL]:makeSkill(17,"laravel","Laravel","#ff2d20","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg"),
 [SkillNames.PYTHON]:makeSkill(18,"python","Python","#3776ab","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"),
 [SkillNames.DOTNET]:makeSkill(19,"dotnet",".NET Core","#512bd4","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dotnetcore/dotnetcore-original.svg"),
 [SkillNames.SOCKETIO]:makeSkill(20,"socketio","Socket.io","#010101","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/socketio/socketio-original.svg"),
 [SkillNames.REDIS]:makeSkill(21,"redis","Redis","#dc382d","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg"),
 [SkillNames.SQLITE]:makeSkill(22,"sqlite","SQLite","#003b57","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg"),
 [SkillNames.CSHARP]:makeSkill(23,"csharp","C#","#9b4993","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg"),
 [SkillNames.PHP]:makeSkill(24,"php","PHP","#777bb4","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg"),
 [SkillNames.PRETTIER]:makeSkill(25,"prettier","Prettier","#f7b93e","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg"),
 [SkillNames.AWS]:makeSkill(26,"aws","AWS","#ff9900","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg"),
 [SkillNames.FIREBASE]:makeSkill(27,"firebase","Firebase","#ffca28","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg"),
 [SkillNames.ANGULAR]:makeSkill(28,"angular","Angular","#dd0031","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg"),
 [SkillNames.BOOTSTRAP]:makeSkill(29,"bootstrap","Bootstrap","#7952b3","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg"),
 [SkillNames.PHOTOSHOP]:makeSkill(30,"photoshop","Adobe Photoshop","#31a8ff","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-plain.svg"),
 [SkillNames.ILLUSTRATOR]:makeSkill(31,"illustrator","Adobe Illustrator","#ff9a00","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-plain.svg"),
 [SkillNames.FIGMA]:makeSkill(32,"figma","Figma","#f24e1e","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg"),
 [SkillNames.CORELDRAW]:makeSkill(33,"coreldraw","CorelDRAW","#00a0df","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/coreldraw/coreldraw-original.svg")
};
export type Experience={id:number;startDate:string;endDate:string;title:string;company:string;description:string[];skills:SkillNames[]};
export const EXPERIENCE:Experience[]=[
 {id:1,startDate:"Current",endDate:"Present",title:"Creative & Digital Marketing Professional",company:"BioMeta Polypack",description:["Create product-focused marketing creatives for garment bags, courier bags, D-cut grocery bags, compostable bags and biohazard bags.","Plan social media calendars, campaigns, reels, product shoots and UGC content for Instagram, Facebook and LinkedIn.","Work on website presentation, product listings, visual consistency and SEO-oriented content."],skills:[SkillNames.PHOTOSHOP,SkillNames.ILLUSTRATOR,SkillNames.FIGMA,SkillNames.CORELDRAW,SkillNames.HTML,SkillNames.CSS,SkillNames.JS]},
 {id:2,startDate:"1.5 years",endDate:"Freelance",title:"Freelance Graphic & Web Designer",company:"Independent",description:["Designed digital creatives, responsive websites, UI layouts and e-commerce experiences for personal and client projects.","Worked with HTML, CSS, JavaScript, Angular, PHP, MySQL, Figma and Adobe tools."],skills:[SkillNames.HTML,SkillNames.CSS,SkillNames.JS,SkillNames.ANGULAR,SkillNames.PHP,SkillNames.PHOTOSHOP,SkillNames.ILLUSTRATOR,SkillNames.FIGMA]},
 {id:3,startDate:"1 year",endDate:"Internship",title:"Angular Developer",company:"OneRoof Technologies LLP",description:["Worked on Angular and TypeScript frontend development, reusable components, responsive layouts and application workflows.","Used Angular services, routing, forms, RxJS and Observables while collaborating on frontend implementation."],skills:[SkillNames.ANGULAR,SkillNames.TS,SkillNames.JS,SkillNames.HTML,SkillNames.CSS]},
 {id:4,startDate:"6 months",endDate:"Internship",title:"Web Designer / Software Developer",company:"Craft Silicon",description:["Contributed to the HealthPlus hospital website, including departments, doctor availability, blogs, shop and appointment booking.","Worked with HTML, CSS, JavaScript, PHP and MySQL, and created interface designs using Figma and Adobe tools."],skills:[SkillNames.HTML,SkillNames.CSS,SkillNames.JS,SkillNames.PHP,SkillNames.PHOTOSHOP,SkillNames.ILLUSTRATOR,SkillNames.FIGMA]}
];
export const themeDisclaimers={light:["Light mode activated!","Bright ideas, brighter screen!"],dark:["Dark mode active. Welcome back.","Back to the dark side — looking sharp."]};
