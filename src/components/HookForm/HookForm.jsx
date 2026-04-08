import React from 'react';
import useInputField from '../hooks/useInputField';

const HookForm = () => {
const [name, handleNameOnChange] = useInputField('');
const [email, handleEmailOnChange] = useInputField('');
const [password,handlePasswordOnChange] = useInputField('');
  const handleSubmit = e => {
    e.preventDefault();
    console.log("submit",name, email, password);
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input defaultValue={name} onChange={handleNameOnChange} type="text"/>
        <br />
        <input defaultValue={email} onChange={handleEmailOnChange} type="email" />
        <br />
        <input defaultValue={password} onChange={handlePasswordOnChange} type="password" />
        <br />
        <input type="submit" value="Submit" />
      </form>
    </div>
  );
};

export default HookForm;