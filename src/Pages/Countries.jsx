import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Header from '../components/Header'
import'./countries.css'
import { Link } from 'react-router-dom';

function Countries() {


  return (
    <>
    <Header/>

  <div id='bcakground'>
      <Container className='m-0 mt-4'>
          <Row>
            <Col>
            <img src="https://cdn.dribbble.com/userupload/28502741/file/original-3182e2a2ce7ce043ae490ee0732ad952.gif" alt="countries-img" />
            </Col>
            <Col>
            <h2>we can know about countries</h2>
    
             <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Et esse voluptatum ducimus voluptas eaque ipsa dolores vero repudiandae sunt aliquam omnis nihil, minima consectetur soluta debitis ab expedita, voluptatem nobis.</p>
             <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Et esse voluptatum ducimus voluptas eaque ipsa dolores vero repudiandae sunt aliquam omnis nihil, minima consectetur soluta debitis ab expedita, voluptatem nobis. Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto sapiente, debitis eos facere maxime sunt vel voluptate, repellat sit repudiandae tenetur omnis tempore animi recusandae quas hic. Distinctio, quisquam incidunt. ,oremo</p>
    
             <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit, at eos. Optio reiciendis quos aspernatur beatae iure alias. Voluptas, adiuis, numquam voluptate, natus reiciendis sed accusamus nemo optio.</p>
    
             <div className='text-center'>
    <Link to={'/countriesview'}><button className='btn btn-danger'>Find Out</button></Link>
             </div>
            </Col>
          </Row>
      
        </Container>
  </div>


    </>
  )
}

export default Countries