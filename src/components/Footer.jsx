import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function Footer() {
  return (
    <>

      <Card className="text-center bg-danger text-dark ">
      <Card.Header>exam</Card.Header>
      <Card.Body>
        <Card.Text>
        Lorem ipsum exercitationem itaque repellat sunt obcaecati quibusdam assumenda, et non tempore natus, nostrum, ea hic eaque.
        </Card.Text>

      </Card.Body>
      <Card.Footer className="text-muted"> CopyRight @2024 by Ts</Card.Footer>
    </Card>
    </>
  )
}

export default Footer