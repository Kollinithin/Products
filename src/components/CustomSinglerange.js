import { useState } from 'react';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';

function CustomSingleRange(){
  const [rangeValue, setRangeValue] = useState(0);
  return(
    <Card className="h-100 shadow-sm p-4">
        <h5 className="fw-bold text-center mb-4">
            7. Single Range
        </h5>

        <Form.Range
            min={0}
            max={100}
            value={rangeValue}
            onChange={(e) => setRangeValue(Number(e.target.value))}
            />

            <hr />

            <div className="text-end small text-muted">
                Value: {rangeValue}
            </div>
            
    </Card>
  );
}
export default CustomSingleRange;