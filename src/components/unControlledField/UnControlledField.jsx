import React from 'react';

const UnControlledField = () => {
  return (
    <div>

      <h2>UnControlled Field</h2>
    
      <form>
      
        <input type="email" name="email" placeholder='email' />         
        <br />
        <input type="password" name="password" placeholder='password' />
      <br />
      <input type="submit" value="Submit" />

      </form>

    </div>
  );
};

export default UnControlledField;