import React from "react";
import { Bookmark } from "lucide-react";
import Card from "./components/Card";

const App = (props) => {

  const jobsOpenings = [
  {
    brand: "Amazon",
    logo: "https://thumbs.dreamstime.com/b/amazon-logo-editorial-illustrative-white-background-eps-download-vector-jpeg-banner-ai-amazon-logo-editorial-illustrative-208329107.jpg",
    time: "5 days ago",
    post: "Senior UI/UX Designer",
    tag1: "Part-time",
    tag2: "Senior Level",
    pay: "$120/hr",
    location: "Mumbai, India"
  },
  {
    brand: "Google",
    logo: "https://static.vecteezy.com/system/resources/previews/013/948/549/non_2x/google-logo-on-transparent-white-background-free-vector.jpg",
    time: "2 weeks ago",
    post: "Frontend Developer",
    tag1: "Full-time",
    tag2: "Mid Level",
    pay: "$100/hr",
    location: "Bangalore, India"
  },
  {
    brand: "Microsoft",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEsx0cmENacsYu8Z3kwcrZJRqc8oFsWe2n3Q&s",
    time: "1 week ago",
    post: "React Developer",
    tag1: "Full-time",
    tag2: "Junior Level",
    pay: "$80/hr",
    location: "Hyderabad, India"
  },
  {
    brand: "Meta",
    logo: "https://cdn.pixabay.com/photo/2021/12/14/22/29/meta-6871457_960_720.png",
    time: "3 days ago",
    post: "Product Designer",
    tag1: "Part-time",
    tag2: "Senior Level",
    pay: "$110/hr",
    location: "Delhi, India"
  },
  {
    brand: "Netflix",
    logo: "https://e7.pngegg.com/pngimages/708/187/png-clipart-netflix-round-logo-tech-companies-thumbnail.png",
    time: "10 days ago",
    post: "UI Designer",
    tag1: "Full-time",
    tag2: "Mid Level",
    pay: "$95/hr",
    location: "Chennai, India"
  },
  {
    brand: "Spotify",
    logo: "https://png.pngtree.com/element_our/png/20181011/spotify-social-media-icon-design-template-vector-png_127005.jpg",
    time: "1 day ago",
    post: "Frontend Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: "$115/hr",
    location: "Berlin, Germany"
  },
  {
    brand: "Airbnb",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8OFlpUuef0eytBXz_kA8mel13KKboAuGp0w&s",
    time: "4 days ago",
    post: "UX Researcher",
    tag1: "Part-time",
    tag2: "Mid Level",
    pay: "$90/hr",
    location: "San Francisco, USA"
  },
  {
    brand: "Uber",
    logo: "https://static.vecteezy.com/system/resources/previews/027/127/501/non_2x/uber-logo-uber-icon-transparent-free-png.png",
    time: "2 days ago",
    post: "Web Developer",
    tag1: "Full-time",
    tag2: "Junior Level",
    pay: "$70/hr",
    location: "Dubai, UAE"
  },
  {
    brand: "Tesla",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0sYXeIVDVKMwpoYJh-dtKXdnylp4I1Tb7Jw&s",
    time: "3 weeks ago",
    post: "Software Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: "$130/hr",
    location: "Austin, USA"
  },
  {
    brand: "Adobe",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrwQfjxYHgFGWPe6kpIwq3xWtlcSrBgjqfbA&s",
    time: "6 days ago",
    post: "UI Developer",
    tag1: "Part-time",
    tag2: "Mid Level",
    pay: "$85/hr",
    location: "London, UK"
  }
];
console.log(jobsOpenings);
  return (
    
      <div className="parent">

        {jobsOpenings.map(function(props, index){
          return<Card key={index}
           brand={props.brand}
           time={props.time}
           post={props.post}
           tag1={props.tag1}
           tag2={props.tag2}
           pay={props.pay}
           location={props.location}
           logo={props.logo}/>
        })}

      </div>    
  );
};

export default App;
