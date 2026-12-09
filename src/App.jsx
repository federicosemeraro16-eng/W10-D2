import { useState } from 'react';
import './App.css'
import MyFooter from './components/fixed_components/MyFooter';
import MyNavbar from './components/fixed_components/MyNavbar';
import Welcome from './components/fixed_components/Welcome';
import GridBooks from './components/GridBook';
import CommentArea from './components/CommentArea';
import MyListGroup from './components/MyListGroup';
import { Row,Container,Col} from 'react-bootstrap';


function App() {
  const [bookSelected, setSelected] = useState(null);

  const selectBook =(asin)=>{
    setSelected(asin)
  }

  return (
    <>
            <MyNavbar />
        <Welcome />
        <Container>
          <Row>
            <Col lg={8}>
              <GridBooks selectBook={selectBook} />
            </Col>
            <Col lg={4} className='mt-5'>
            <div className='sticky-top'>
            <CommentArea asinId={bookSelected}/>
            </div>
            </Col>
          </Row>
        </Container>
        <MyFooter />

      </>
    )
  }


      
  
  
export default App
