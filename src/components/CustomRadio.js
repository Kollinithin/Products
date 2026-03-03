import { useState } from 'react';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';

function CustomRadio(){
      const [radioFruit, setRadioFruit] = useState("");
  return(
    <Card className="h-100 shadow-sm p-4">
              <h5 className="fw-bold text-center mb-4">4. Radio</h5>

              <Form.Check
                type="radio"
                name="radioFruit"
                label="Apples"
                value="Apples"
                checked={radioFruit === "Apples"}
                onChange={(e) => setRadioFruit(e.target.value)}
                className="mb-2"
              />

              <Form.Check
                type="radio"
                name="radioFruit"
                label="Mango"
                value="Mango"
                checked={radioFruit === "Mango"}
                onChange={(e) => setRadioFruit(e.target.value)}
              />

              <hr />

              <div className="text-end small text-muted">
                {radioFruit}
              </div>
            </Card>
  );
}
export default CustomRadio;