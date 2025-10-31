import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Header from '../components/Header';
import { useState } from 'react';
import Form from 'react-bootstrap/Form';
import Footer from '../components/Footer';
import Swal from 'sweetalert2'

function CountriesView() {


    const [countryName, setCountryName] = useState('');
  const [countryData, setCountryData] = useState(null);

  const getData = async () => {
    if (!countryName.trim()) {
      alert('');

            Swal.fire({
        title: 'country is empty!',
        text: 'Please enter a country name.',
        icon: 'warning',
        confirmButtonText: 'Cool'
      })
      return;
    }

    try {
      const response = await fetch(`https://restcountries.com/v3.1/name/${countryName}`);
    
      const data = await response.json();
      setCountryData(data[0]); 
    } catch (err) {
     console.log(err);
     
    }
  };
  return (
    <>
    <Header/>


    <div id='bg-img'>
        <div className="text-center m-5">
          <Form className="m-5">
            <Form.Group className="mb-3">
              <h1 className='m-5'>Enter Country Name</h1>
              <Form.Control
                type="text"
                placeholder="Enter country"
                onChange={(e) => setCountryName(e.target.value)}
              />
            </Form.Group>
  
            <Button variant="primary" onClick={getData}>
              Submit
            </Button>
          </Form>
        
        </div>
  
    
        <Container className="m-5">
          <Row>
            <Col sm>
              {countryData && (
                <Card style={{ width: '18rem' }}>
                  <Card.Img variant="top" src={countryData.flags.png} alt={countryData.name.common} />
                  <Card.Body>
                    <Card.Title>{countryData.name.common}</Card.Title>
                    <Card.Text>
                      <strong>Capital:</strong> {countryData.capital?.[0] || 'N/A'}
                      <br />
                      <strong>Region:</strong> {countryData.region}
                      <br />
                      <strong>Population:</strong> {countryData.population.toLocaleString()}
                    </Card.Text>
                    <Button
                      variant="primary"
                      href={countryData.maps.googleMaps}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View on Map
                    </Button>
                  </Card.Body>
                </Card>
              )}
            </Col>
          </Row>
        </Container>
    </div>


<Footer/>
    </>
  )
}

export default CountriesView