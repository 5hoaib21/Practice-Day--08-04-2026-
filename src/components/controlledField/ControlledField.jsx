import React, { useState } from 'react';

const ControlledField = () => {

  const [password, setPassword] = useState('');
  const [error, setError] = useState('');


  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('submitted');
  if(password.length < 6){
      setError('Password is too short');
    } else {
      setError('');
    }
  }
  const handlePasswordOnChange = e => {
    console.log(e.target.value);
    setPassword(e.target.value)

    // if(password.length < 5){
    //   setError('Password is too short');
    // } else {
    //   setError('');
    // }
  }
  return (
    <div>
      <h2>Controlled Field</h2>
      <form onSubmit={handleSubmit}>
        <input type="email" name='email' placeholder='Email' required />
        <br />
        <input type="password" onChange={handlePasswordOnChange} defaultValue={password} name='password' placeholder='password' required />
        <br />
        <input type="submit" value="Submit" />
      </form>
        {error && <p style={{color: 'red'}}>{error}</p>}
    </div>
  );
};

export default ControlledField;