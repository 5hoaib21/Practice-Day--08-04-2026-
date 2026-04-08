import React from 'react';

const FormActions = () => {

  const handleFormAction = (formData) => {

    console.log(formData.get('name'));
    console.log(formData.get('email'));
  }



  return (
    <div>
      <h2>Form Actions</h2>
      <form action={handleFormAction}>
        <input type="text" name="name" placeholder='name' />
        <br />
        <input type="email" name="email" placeholder='email' />
        <br />
        <input type="submit" value="Submit" />
      </form>
    </div>
  );
};

export default FormActions;