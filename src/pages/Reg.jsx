import React, { useState } from "react";
import "../Style/reg.css";
import axios from "axios";

const Reg = () => {
  let [name, setName] = useState("");
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  let [cpassword, setCPassword] = useState("");
  let [gender, setGender] = useState("");
  let [dob, setDob] = useState("");
  let [country, setCountry] = useState("");
  let [check, setCheck] = useState(false);

  let API_URL = "http://localhost:5000/Student";

  // console.log("Name :", name);
  // console.log("Email :", email);
  // console.log("Password :", password);
  // console.log("CPassword :", cpassword);
  // console.log("Gender :", gender);
  // console.log("Dob :", dob);
  // console.log("Country :", country);

  const validation = () => {
    // should be min3 and max 20 characters
    let REG_Name = /^[a-zA-Z]{3,20}$/;
    let REG_Email = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    let REG_Password = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (name == "" || email == "" || password == "" || cpassword == "" || gender == "" || dob == "" || country == "") {
      alert("Please fill all the details");
      return false;
    }
    if (!REG_Name.test(name)) {
      alert("Name should be min3 and max 20 characters");
      return false;
    }
    if (!REG_Email.test(email)) {
      alert("Please enter a valid email");
      return false;
    }
    if (!REG_Password.test(password)) {
      alert("Password should be min8 and max 20 characters");
      return false;
    }
    if (password != cpassword) {
      alert("Password and Confirm Password should be same");
      return false;
    }
    if (gender == "") {
      alert("Please fill your gender");
      return false;
    }
    if (dob == "") {
      alert("Please fill your date of birth");
      return false;
    }
    if (country == "") {
      alert("Please fill your country");
      return false;
    }

    // checkbox
    if (!check) {
      alert("Please accept the terms and conditions");
      return false;
    }

    return true;
  };

  const PostData = (e) => {
    e.preventDefault();
    if (validation()) {
      alert("Registration Successful");
    }

    let data = { name, email, password, gender, dob, country };
    axios
      .post(API_URL, data)
      .then(() => {
        alert("data sent");
      })
      .catch(() => {
        alert("some thing went wrong");
      });
  };

  return (
    <div className="REG-Container">
      <h1> Create Your Account Join us and get started today</h1>
      <form action="" className="REG-Form" onSubmit={PostData}>
        <label htmlFor="">Full name</label>
        <input
          type="text"
          placeholder="Enter your full name"
          onChange={(x) => {
            setName(x.target.value);
          }}
        />

        <label htmlFor="">Email Address</label>
        <input
          type="email"
          placeholder="Enter your email"
          onChange={(x) => {
            setEmail(x.target.value);
          }}
        />

        <label htmlFor="">Password</label>
        <input
          type="password"
          placeholder="Create a password"
          onChange={(x) => {
            setPassword(x.target.value);
          }}
        />

        <label htmlFor="">Confirm Password</label>
        <input
          type="password"
          placeholder="Confirm your password"
          onChange={(x) => {
            setCPassword(x.target.value);
          }}
        />

        <div>
          <label htmlFor="">Gender</label>
          <label htmlFor="">Male</label>
          <input
            type="radio"
            value="Male"
            name="gender"
            onChange={(x) => {
              setGender(x.target.value);
            }}
          />
          <label htmlFor="">Female</label>
          <input
            type="radio"
            value="Female"
            name="gender"
            onChange={(x) => {
              setGender(x.target.value);
            }}
          />

          <label htmlFor="">Other</label>
          <input
            type="radio"
            value="Other"
            name="gender"
            onChange={(x) => {
              setGender(x.target.value);
            }}
          />
        </div>

        <label htmlFor="">Date of Birth</label>
        <input
          type="date"
          onChange={(x) => {
            setDob(x.target.value);
          }}
        />

        <label htmlFor="">Country</label>
        <select
          name=""
          id=""
          onChange={(x) => {
            setCountry(x.target.value);
          }}
        >
          <option value="">Select Country</option>
          <option value="INDIA">INDIA</option>
          <option value="PAK">PAK</option>
          <option value="USK">USK</option>
          <option value="UK">UK</option>
          <option value="UA">UA</option>
          <option value="UAE">UAE</option>
        </select>

        <p>
          <input
            type="checkbox"
            onChange={(x) => {
              setCheck(x.target.checked);
            }}
          />
          i agree to the Terms of Service and Privacy Policy{" "}
        </p>

        <button>REGISTER NOW</button>
      </form>
    </div>
  );
};

export default Reg;
