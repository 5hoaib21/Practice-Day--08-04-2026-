import { useState } from "react";

const useInputField = (initialValue) => {
const [value, setValue] = useState(initialValue);


const handleFieldOnChange = e => {
  setValue(e.target.value);
}
return [value, handleFieldOnChange];

}

export default useInputField;