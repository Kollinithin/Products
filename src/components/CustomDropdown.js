import { useState } from 'react';
import Dropdown from 'react-bootstrap/Dropdown';
import Card from 'react-bootstrap/Card';

function CustomDropdown(){
    const [gender, setGender] = useState("Select Gender");
  return(
    <Card className="h-100 shadow-sm p-4">
        <h5 className="fw-bold text-center mb-4">2. Dropdown</h5>

        <div className="text-center mb-3">
                <Dropdown onSelect={setGender}>
                  <Dropdown.Toggle className="px-4">
                    {gender}
                  </Dropdown.Toggle>
                  <Dropdown.Menu>
                    <Dropdown.Item eventKey="Male">Male</Dropdown.Item>
                    <Dropdown.Item eventKey="Female">Female</Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
        </div>

        <hr />

        <div className="text-end small text-muted">
            Selected: {gender}
        </div>
    </Card>

  );
}
export default CustomDropdown;