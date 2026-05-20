import reactLogo from "./assets/react.svg";
import { useState } from "react";
let today= new Date().toLocaleDateString();
let timeNow= new Date().toLocaleTimeString();
const title=["My React App", "Welcome to React", "Jsx in React"];

function FollowButton(){
  const [follow, setFollow] = useState(0);
  function changeFollow(){
    setFollow(!follow);
  }
  return (
    <button onClick={changeFollow}>
      {follow ? "Following" : "Follow me"}
    </button>
  );
}

function Count(){
  const [count,setCount]=useState(0);
  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count +1)}>Increment</button>
      <button onClick={() => setCount(count -1)}>Descrement</button>
    </div>
  )
}

function titleRandom(){
  const randomIndex= Math.floor(Math.random()*title.length);
  return title[randomIndex];
}

function Header(){
  const name = "Loan Do";
  const isLoggedIn=false;
  const items= ["item 1", "item 2", "item 3"];
  const user={name: "khanh", age:18, email: "dddd@gmail.com"};
  
  return(
    <>
      <h1 style={{color: "red", fontSize:"40px"}}>{titleRandom()}</h1>
      <p>This is my app</p>
      <p>This is a simple React application</p>
      <p>Create by {name}.</p>
      <h2>{2+3}</h2>
      <p>Today is {today}. Now is {timeNow} </p>
      <p>{isLoggedIn ? "Welcome back" : "Please login"}</p>
      <ul>
        {items.map((items,index) => (
          <li key={index}>{items}</li>
        ))}
      </ul>
      <div>
        <h3>User Information</h3>
        <p>Name: {user.name}</p>
        <p>Age: {user.age}</p>
        <p>Email: {user.email}</p>
      </div>
      <img src={reactLogo} alt="react" width="100" className="react" />
    </>
  );
}
function App(){
  return (
    <div> 
      <Header/>
      <FollowButton/>
      <Count/>
    </div>
  );
}
export default App;