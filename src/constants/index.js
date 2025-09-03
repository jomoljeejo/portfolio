import {
  logo,
  backend,
  creator,
  mobile,
  web,
  github,
  menu,
  close,
  css,
  mysql,
  express,
  aws,
  mui,
  gsap,
  framer,
  figma,
  git,
  html,
  javascript,
  mongodb,
  nodejs,
  reactjs,
  redux,
  tailwind,
  threejs,
  firstTestimonial,
  secondTestimonial,
  thirdTestimonial,
  project2,
  project3,
  gearXpert,
} from '../assets'

// Import Geneze logo separately if available
import tekisky from "../assets/company/tekisky.png";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  
  {
    title: "Android App Developer",
    icon: mobile,
  },
  
  {
    title: "Creative Interface Designer ",
    icon: creator,
  },
];

const technologies = [
  
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "gsap",
    icon: gsap,
  },
  {
    name: "framer",
    icon: framer,
  },

  {
    name: "figma",
    icon: figma,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Material Ui",
    icon: mui,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "Express Js",
    icon: express,
  },
  {
    name: "AWS",
    icon: aws,
  },

  {
    name: "MySql",
    icon: mysql,
  },
  {
    name: "git",
    icon: git,
  },
];

const experiences = [
  {
    title: "Android App Development Intern",
    company_name: "Geneze Technologies LLP",
    icon: tekisky,
    iconBg: "#383E56",
    date: "June 2024 – July 2024",
    points: [
      "Developed and tested mobile applications using Flutter and Android Studio.",
      "Built intuitive UI components and implemented features for better user experience.",
      "Collaborated with developers and designers to deliver efficient, scalable code.",
      "Gained practical knowledge in app deployment, debugging, and version control with Git.",
    ],
  },
];


const testimonials = [
  
];

const projects = [
  {
    name: "Drainage Safety Sentinel",
    description:
      "An IoT and AI-powered smart monitoring system that detects toxic gases and drainage blockages in real time, ensuring safety and efficiency in urban drainage networks.",
    tags: [
      {
        name: "arduino",
        color: "blue-text-gradient",
      },
      {
        name: "esp8266",
        color: "green-text-gradient",
      },
      {
        name: "ml",
        color: "pink-text-gradient",
      },
    ],
    image: project2,
    source_code_link: "https://github.com/",
  },
  {
    name: "ATTEN AI",
    description:
      "A smart attendance system powered by facial recognition and machine learning for automatic and accurate student attendance tracking.",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "opencv",
        color: "green-text-gradient",
      },
      {
        name: "ml",
        color: "pink-text-gradient",
      },
    ],
    image: gearXpert,
    source_code_link: "https://github.com/",
  },
  {
    name: "GEST CLICK",
    description:
      "A gesture-controlled virtual mouse using computer vision and hand tracking. Designed for contactless interaction and accessibility.",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "mediapipe",
        color: "white-text-gradient",
      },
      {
        name: "opencv",
        color: "green-text-gradient",
      },
    ],
    image: project3,
    source_code_link: "https://github.com/",
  },
];

export { services, technologies, experiences, testimonials, projects };
