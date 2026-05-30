import axios from "axios";
import React, { useEffect, useState } from "react";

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
        console.log(res.data);

        //    set the data to state

        setStudent(res.data);
      })
      .catch(() => {
        console.log("unable to get the data");
      });
  };
  useEffect(()=>{
  GetData()
  },[])

  return (
    <div>
      {Student.map((x) => {
        return(
            <div>
                {x.name}
            </div>
        )
      })}

      {/* <button onClick={GetData}>get data </button> */}
    </div>
  );
};

export default Home;
