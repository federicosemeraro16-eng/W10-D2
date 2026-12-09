import { Container} from "react-bootstrap";


const actualYear = new Date().getFullYear()


const MyFooter =()=>{
  return(
      <Container fluid as='footer' className="bg-dark text-center text-light py-2" data-bs-theme="dark">
        <p className="text-muted mb-0"><strong className="text-light">EPICODE</strong> - Copyright {actualYear}</p>
      </Container>
  )
}
export default MyFooter