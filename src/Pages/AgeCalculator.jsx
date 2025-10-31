import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Header from '../components/Header'
import { useState } from 'react';
import Swal from 'sweetalert2'
import Footer from '../components/Footer';

function AgeCalculator() {

 const [dob, setDob] = useState('');
  const [age, setAge] = useState(null);

  const getdata = () => {

    if (!dob) {
     

      Swal.fire({
  title: 'Date of Brith is empty!',
  text: 'Please select your date of birth',
  icon: 'warning',
  confirmButtonText: 'Cool'
})
      return;
    }

    const birthDate = new Date(dob);
    const today = new Date();

    let calculatedAge = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      calculatedAge--;
    }

    setAge(calculatedAge);
  };
  return (
    <>
    <Header/>

      <Form className="p-3">
        <Form.Group className="mb-3" controlId="dob">
          <Form.Label>Enter Your Date of Birth</Form.Label>
          <Form.Control
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
          />
        </Form.Group>

        <Button variant="primary" onClick={getdata} >
          Submit
        </Button>
      </Form>

      {age !== null && (
        <h4 className="mt-3 text-success">Your age is: {age} years</h4>
      )}

      <Footer/>
    </>
  )
}

export default AgeCalculator