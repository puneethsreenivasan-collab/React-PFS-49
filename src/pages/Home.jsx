import axios from "axios";
import React, { useEffect, useState } from "react";

import "../Style/home.css";
const Home = () => {
  // 4 create a state

  let [Student, setStudent] = useState([]);

  //  1 get date from url

  let API_URL = "http://localhost:5000/Student";

  // 2create a function to get the data

  const GetData = () => {
    // 3 to get the data we use axios
    // so import axios from 'axios'
    // get() is used to get the data
    // pass the url as a arg
    // axios give's res from the url
    // to handle it use try and catch if u use try and catch make the function as async
    // or then and catch
    axios
      .get(API_URL)
      .then((res) => {
        // to get the data after that store it in a state
        // console.log(res.data);

        //    set the data to state

        setStudent(res.data);
      })
      .catch(() => {
        console.log("unable to get the data");
      });
  };
  useEffect(() => {
    GetData();
  }, []);

  // function to delete the data

  const DeleteData = (x) => {
// axios.delete(`http://localhost:5000/Student/${x.id}`)
// axios.delete(API_URL+"/"+x.id)

axios.delete(`${API_URL}/${x.id}`)
.then(()=>{
  alert("deleted");
  GetData();

})
.catch(()=>{
  alert("unable to delete");
})


    console.log("delete", x);
   
  };

  return (
    <div className="home-container">
      {Student.map((x) => {
        return (
          <div key={x.id} className="home-home">
            <div className="home-img">
              <h1>{x.name}</h1>
            </div>
            <div>
              {" "}
              <h1>{x.email}</h1>
              <h1>{x.password}</h1>
              <h1>{x.gender}</h1>
              <h1>{x.dob}</h1>
              <h1>{x.country}</h1>
              <button onClick={()=>{DeleteData(x)}}>Delete</button>
            </div>
          </div>
        );
      })}

      {/* <button onClick={GetData}>get data </button> */}
    </div>
  );
};

export default Home;
