import './App.css';
import { useRef } from 'react';

function App() {
  const firstNameref = useRef();
  const lastNameref = useRef();
  const emailref = useRef();
  const passwordref = useRef();
  const mobileNumberref = useRef();

  const myfunction = async () => {
    const mybody = {
      firstName: firstNameref.current.value,
      lastName: lastNameref.current.value,
      email: emailref.current.value,
      password: passwordref.current.value,
      mobileNumber: mobileNumberref.current.value
    };

    const requestmethod = {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(mybody)
    };

    try {
      const res = await fetch("http://localhost:2222/mydetails", requestmethod);
      const data = await res.json();
      console.log("Successful data post:", data);
      alert("Signup successful!");
    } catch (err) {
      console.log(" Something went wrong:", err);
      alert("Signup failed!");
    }
  };

  return (
    <div className="App">
      <form>
        <h1>Signup</h1>
        <div>
          <label>First Name:</label>
          <input ref={firstNameref} type='text' />
        </div>
        <div>
          <label>Last Name:</label>
          <input ref={lastNameref} type='text' />
        </div>
        <div>
          <label>Email:</label>
          <input ref={emailref} type='email' />
        </div>
        <div>
          <label>Password:</label>
          <input ref={passwordref} type='password' />
        </div>
        <div>
          <label>Mobile Number:</label>
          <input ref={mobileNumberref} type='tel' />
        </div>
        <button type='button' onClick={myfunction}>Signup</button>
      </form>
      <form>
        <label>TODOLIST</label>
        <input type='text'></input>
        <button>Add</button>
      </form>
    </div>
  );
}

export default App;
