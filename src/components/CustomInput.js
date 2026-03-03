import { useState } from 'react';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';

function CustomInput(){
    const [customText, setCustomText] = useState("Default Text");
    const [rate, setRate] = useState(0);
    const [gst, setGst] = useState(0);
  return(
    <Card className="h-100 shadow-sm p-4">
              <h5 className="fw-bold text-center mb-4">1. Inputs</h5>

              <Form.Control
                className="mb-2"
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
              />
              <div className="text-end small text-muted mb-3">
                {customText}
              </div>

              <Form.Control
                type="number"
                className="mb-2"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
              />
              <div className="text-end small text-muted mb-3">
                Rate: {rate}
              </div>

              <Form.Control
                type="number"
                className="mb-2"
                value={gst}
                onChange={(e) => setGst(e.target.value)}
              />
              <div className="text-end small text-muted">
                GST: {gst}
              </div>

              <hr />

              <div className="text-end fw-bold">
                Total: ₹{Number(rate) + Number(gst)}
              </div>
            </Card>
  );
}
export default CustomInput;