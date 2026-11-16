import { Code2 } from 'lucide-react';
import AnimatedHeading from './AnimatedHeading';
import FlowingMenu from './FlowingMenu';

export const resumeSkillGroups = [
  {title:'Languages & web',items:['Python','Java','C++','TypeScript','SQL','HTML','CSS']},
  {title:'AI & machine learning',items:['PyTorch','Scikit-Learn','YOLOv8','EfficientNet','ResNet50','VGG16','Computer Vision','Deep Learning','XGBoost','LightGBM','Time-series Forecasting (GRU)','Model Training & Evaluation']},
  {title:'Frameworks & development',items:['Spring Boot','Node.js','Express.js','Next.js','React','Tailwind CSS','FastAPI','Streamlit','REST APIs','OOP','Data Structures & Algorithms']},
  {title:'Data science & visualization',items:['NumPy','Pandas','Matplotlib','Seaborn','Power BI','Data Visualization','Exploratory Data Analysis']},
  {title:'Databases',items:['MySQL','PostgreSQL','MongoDB','MongoDB GridFS','Supabase','Firebase','Redis']},
  {title:'Automation & AI agents',items:['n8n','AI Agents','Agent Harnesses & Tool Use','Amazon Bedrock','Anthropic API','Google Gemini API','Telegram MTProto API','Webhooks','API Integration','Process Automation']},
  {title:'Cloud & tools',items:['AWS','Docker','Apache Kafka','Git','GitHub','Postman','Google Colab']},
  {title:'Business & leadership',items:['Financial Planning','Sponsorship Acquisition','Budget Management','Stakeholder & Vendor Management']},
];

export default function SkillsSection({ theme = 'dark' }) {
  const light = theme === 'light';
  return <section id="skills" className="resume-skills section-shell section-padding" aria-label="Skills and technologies">
    <div className="section-heading"><div><p className="eyebrow"><span>03 /</span> SKILLS & TECHNOLOGIES</p><AnimatedHeading text="The skills behind" accent="the work."/></div><p>My complete toolkit, from languages<br/>and frameworks to data and leadership.</p></div>
    <div className="skills-summary"><span><Code2 size={20} aria-hidden="true"/> THE COMPLETE TOOLKIT</span><span>8 AREAS OF EXPERTISE</span></div>
    <FlowingMenu items={resumeSkillGroups.map((group,index)=>({id:`skill-group-${index+1}`,link:`#skill-group-${index+1}`,text:group.title,image:'/skill-code.svg',skills:group.items,number:String(index+1).padStart(2,'0')}))} speed={24} textColor={light ? '#0b1530' : '#f0ebdf'} bgColor={light ? '#f3f5fa' : '#151515'} marqueeBgColor={light ? '#2346e8' : '#ff6a3d'} marqueeTextColor={light ? '#ffffff' : '#151515'} borderColor={light ? '#dde3ee' : '#363634'}/>
  </section>;
}
