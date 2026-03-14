
import Card from "./components/card.jsx"

function App() {
  
   const jobs = [
  {
    brandlogo: "https://logo.clearbit.com/google.com",
    name: "Google",
    datePosted: "2 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior",
    pay: "$120k/year",
    location: "California, USA"
  },
  {
    brandlogo: "https://logo.clearbit.com/amazon.com",
    name: "Amazon",
    datePosted: "5 days ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Senior",
    pay: "$140k/year",
    location: "Seattle, USA"
  },
  {
    brandlogo: "https://logo.clearbit.com/meta.com",
    name: "Meta",
    datePosted: "1 day ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Junior",
    pay: "$115k/year",
    location: "New York, USA"
  },
  {
    brandlogo: "https://logo.clearbit.com/apple.com",
    name: "Apple",
    datePosted: "3 days ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior",
    pay: "$150k/year",
    location: "Cupertino, USA"
  },
  {
    brandlogo: "https://logo.clearbit.com/netflix.com",
    name: "Netflix",
    datePosted: "6 days ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Senior",
    pay: "$160k/year",
    location: "Los Gatos, USA"
  },
  {
    brandlogo: "https://logo.clearbit.com/microsoft.com",
    name: "Microsoft",
    datePosted: "4 days ago",
    post: "Software Developer",
    tag1: "Full Time",
    tag2: "Junior",
    pay: "$125k/year",
    location: "Redmond, USA"
  },
  {
    brandlogo: "https://logo.clearbit.com/tesla.com",
    name: "Tesla",
    datePosted: "2 days ago",
    post: "Embedded Systems Engineer",
    tag1: "Full Time",
    tag2: "Senior",
    pay: "$145k/year",
    location: "Austin, USA"
  },
  {
    brandlogo: "https://logo.clearbit.com/nvidia.com",
    name: "NVIDIA",
    datePosted: "7 days ago",
    post: "AI Engineer",
    tag1: "Full Time",
    tag2: "Senior",
    pay: "$170k/year",
    location: "Santa Clara, USA"
  },
  {
    brandlogo: "https://logo.clearbit.com/adobe.com",
    name: "Adobe",
    datePosted: "3 days ago",
    post: "UI Engineer",
    tag1: "Part Time",
    tag2: "Junior",
    pay: "$90/hour",
    location: "San Jose, USA"
  },
  {
    brandlogo: "https://logo.clearbit.com/openai.com",
    name: "OpenAI",
    datePosted: "1 day ago",
    post: "Machine Learning Engineer",
    tag1: "Full Time",
    tag2: "Senior",
    pay: "$180k/year",
    location: "San Francisco, USA"
  }
];
  return (
    
    <div className="parent">
      
       {jobs.map(function(e){
         return <Card name={e.name} logo={e.brandlogo} posted={e.datePosted} post={e.post} tag1={e.tag1} tag2={e.tag2} pay={e.pay} loc={e.location}/>
       })}
      
    </div>
    
  )
}

export default App
