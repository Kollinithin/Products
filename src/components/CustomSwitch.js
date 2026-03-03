import { useState } from 'react';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';

function CustomSwitch(){
     const [isEnabled, setIsEnabled] = useState(false);
    return(
        <Card className="h-100 shadow-sm p-4">
              <h5 className="fw-bold text-center mb-4">5. Switch</h5>

              <Form.Check
                type="switch"
                label="Enable Feature"
                checked={isEnabled}
                onChange={(e) => setIsEnabled(e.target.checked)}
              />

              <hr />

              <div className="text-end small text-muted">
                {isEnabled ? "Enabled" : "Disabled"}
              </div>
            </Card>
    );
}
export default CustomSwitch;