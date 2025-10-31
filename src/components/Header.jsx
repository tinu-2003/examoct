import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { Link } from 'react-router-dom';


function Header() {
  return (
    <>

         <Navbar collapseOnSelect expand="lg" className="bg-danger">
      <Container className='color-dark'>
        <Navbar.Brand href="#home" className='text-dark fs-4'>React-Exam</Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
       
          
          </Nav>
          <Nav >
           <Link to='/agecalculator'> <Nav  className='text-dark fs-4 m-3 '>Age-Calculator</Nav></Link>
           <Link to='/countries'>
              <Nav  className='text-dark fs-4 m-3'>
                 Countries Details
              </Nav>
           </Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </>
  )
}

export default Header