import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import CustomInput from '../components/CustomInput';
import CustomDropdown from '../components/CustomDropdown';
import CustomCheckbox from '../components/CustomCheckbox';
import CustomRadio from '../components/CustomRadio';
import CustomSwitch from '../components/CustomSwitch';
import CustomDoublerange from '../components/CustomDoublerange';
import CustomSingleRange from '../components/CustomSingleRange';

function Home(){
  return (
    <Container fluid className="bg-light min-vh-100 py-4">
      <Container style={{ maxWidth: "1100px" }}>
        <Row className="g-4">

          {/* 1 Inputs */}
          <Col md={6}>
            <CustomInput/>
          </Col>

          {/* 2 Dropdown */}
          <Col md={6}>
            <CustomDropdown/>
          </Col>

          {/* 3 Checkbox */}
          <Col md={6}>
            <CustomCheckbox/>
          </Col>

          {/* 4 Radio */}
          <Col md={6}>
            <CustomRadio/>
          </Col>

          {/* 5 Switch */}
          <Col md={6}>
            <CustomSwitch/>
          </Col>

          {/* 6. Double Range (Bootstrap Only Proper Version) */}
          <Col md={6}>
            <CustomDoublerange/>
          </Col>  
          {/* 7 Single Range */}
          <Col md={6}>
            <CustomSingleRange/>
          </Col>

        </Row>
      </Container>
    </Container>
  );

}
export default Home;