import { useState } from 'react';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';

function CustomCheckbox(){
    const [checkboxFruit, setCheckboxFruit] = useState([]);

    const handleCheckboxChange = (event) => {
    const { value, checked } = event.target;

    if (checked) {
      setCheckboxFruit((prev) => [...prev, value]);
    } else {
      setCheckboxFruit((prev) =>
        prev.filter((item) => item !== value)
      );
    }
  };
  return(
    <Card className="h-100 shadow-sm p-4">
              <h5 className="fw-bold text-center mb-4">3. Checkbox</h5>

              <Form.Check
                type="checkbox"
                label="Apples"
                value="Apples"
                checked={checkboxFruit.includes("Apples")}
                onChange={handleCheckboxChange}
                className="mb-2"
              />

              <Form.Check
                type="checkbox"
                label="Mango"
                value="Mango"
                checked={checkboxFruit.includes("Mango")}
                onChange={handleCheckboxChange}
              />

              <hr />

              <div className="text-end small text-muted">
                {checkboxFruit.join(", ")}
              </div>
            </Card> 
  );
}
export default CustomCheckbox;