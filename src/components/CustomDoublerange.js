import { useState } from 'react';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';

function CustomDoublerange(){
    const [minValue, setMinValue] = useState(0);
    const [maxValue, setMaxValue] = useState(10000);
  return(
    <Card className="h-100 shadow-sm p-4">
        <h5 className="fw-bold text-center mb-4">
            6. Double Range (0 - 10000)
        </h5>

          {/* Min Slider */}
          <div className="mb-3">
          <Form.Range
            min={0}
            max={10000}
            value={minValue}
            onChange={(e) => {
            const value = Number(e.target.value);
            if (value <= maxValue) {
              setMinValue(value);
            }
          }}
          />
          </div>

          {/* Max Slider */}
          <div>
          <Form.Range
            min={0}
            max={10000}
            value={maxValue}
            onChange={(e) => {
            const value = Number(e.target.value);
            if (value >= minValue) {
              setMaxValue(value);
            }
          }}
          />
          </div>
            <hr />
          <div className="d-flex justify-content-between small text-muted">
            <div>
              <strong>Minimum:</strong> ₹{minValue}
            </div>
            <div>
              <strong>Maximum:</strong> ₹{maxValue}
            </div>
          </div>
    </Card>       
    );
}
export default CustomDoublerange;