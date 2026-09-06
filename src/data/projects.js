import lostFoundImage from '../assets/projects/LostFoundApp.png';
import PetaDunia from '../assets/projects/PetaDunia.png';

const projects = [
  {
    id: 1,
    title: 'Lost & Found Campus App',
    category: 'Mobile App',
    status: 'Completed',
    description:
      'A mobile application that allows users to report, search, and manage lost and found items through a user-friendly interface, with an integrated chat feature for communication.',
    technologies: [
      'Flutter',
      'Dart',
      'Firebase',
      'Cloudinary',
    ],
    image: lostFoundImage,
    githubUrl: 'https://github.com/fareedezani12/Lost-and-Found-App.git',
    liveUrl: 'https://campus-lostn-found.netlify.app/',
  },

  {
    id: 2,
    title: 'Peta Dunia Cafe Ordering System',
    category: 'Web System',
    description:
      'A web-based cafe ordering system designed to manage menus, customer orders, payments, and daily cafe operations through a centralized platform.',
    technologies: [
      'Laravel',
      'PHP',
      'MySQL',
    ],
    image: PetaDunia,
    githubUrl: 'https://github.com/fareedezani12/Online-Ordering-Cafe-Website.git',
    liveUrl: '',
    status: 'Completed',
  },

  {
    id: 3,
    title: 'AuRA: An AI-Based Gold Price Prediction Using Sentiment Analysis',
    category: 'AI / Data',
    status: 'Ongoing',
    description:
      'An AI-based gold price prediction system that combines historical gold price data with financial news sentiment, with educational module for beginner investors.',
    technologies: [
      'Python',
      'VADER',
      'LSTM',
      'NLP',
      'Data Analysis',
    ],
    image: '',
    githubUrl: '',
    liveUrl: '',
  },

  {
    id: 4,
    title: 'Buddy: AI-Powered Student Stress & Workload Management System',
    category: 'AI / Data',
    status: 'Ongoing',
    description:
      'An AI-powered student stress and workload management system designed to help students monitor stress levels, manage academic workloads, and maintain a healthier balance across different areas of daily life.',
    technologies: [],
    image: '',
    githubUrl: '',
    liveUrl: '',
  },
];

export default projects;