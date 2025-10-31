import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';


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
          <Nav>
            <Nav.Link href="/agecalculator" className='text-dark fs-4'>Age-Calculator</Nav.Link>
            <Nav.Link eventKey={2} href="/countries" className='text-dark fs-4'>
               Countries Details
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </>
  )
}

export default Header