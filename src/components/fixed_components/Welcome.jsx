import { Container } from "react-bootstrap";




const Welcome = () => {
  return (
    <Container fluid as="section" className="hero bg-light mt-2 text-center py-4">
      <h1>Benvenuti in EpiBooks!</h1>
      <p>Il catalogo dei libri fantasy</p>
    </Container>
  )
}

export default Welcome