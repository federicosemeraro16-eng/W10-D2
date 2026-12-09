import { useState } from 'react';
import fantasy from '../data/fantasy.json';
import { Container,Row,Col,Form, FormLabel, ButtonGroup, Button } from 'react-bootstrap';
import SingleBook from "./SingleBook";
import './GridBook.css'

function GridBook({selectBook}) {
  const [books, setBooks] = useState(fantasy)
  const [query, setQuery] = useState('')
  const [filterOption, setFilterOption] = useState('')

  const order = (type) => {
    const booksToSort = [...books];
    if (type === 'asc') {
      setBooks(
        booksToSort.sort((a, b) => a.price - b.price))
    } else if (type === 'desc') {
      setBooks(
        booksToSort.sort((a, b) => b.price - a.price)
      )
    } else if (type === 'title') {
      setBooks(
        booksToSort.sort((a, b) => a.title.localeCompare(b.title))
      )
    }
  }
  const filteredBooks = books.filter((book) => {

    const matchTitle = book.title.trim().toLocaleLowerCase().includes(query.trim().toLowerCase());

    let matchPrice = true;

    if (filterOption === 'low') {
      matchPrice = book.price <= 10;
    } else if (filterOption === 'midd') {
      matchPrice = book.price <= 15;
    } else if (filterOption === 'high') {
      matchPrice = book.price <= 20
    }
    return matchTitle && matchPrice
  })

  const options = [{ id: 1, value: '', text: 'Tutti' }, { id: 2, value: 'low', text: 'Fino a 10€' }, { id: 3, value: 'midd', text: 'Fino a 15€' }, { id: 4, value: 'high', text: 'Fino a 20€' }]

  return (
    <>
      <Container as='main' className="mt-4">
        <Row>
          <Col xs={8}>
            <FormLabel>Cerca un libro</FormLabel>
            <Form.Control className='mb-2 w-75' placeholder="Titolo..." value={query} onChange={(e) => setQuery( e.target.value )} /></Col>
          <Col xs={4}>
            <FormLabel>Prezzo Massimo : </FormLabel>
            <Form.Select value={filterOption} onChange={(e) => setFilterOption( e.target.value )}>
              {options.map((option) => <option value={option.value} key={option.id}>{option.text}</option>)}
            </Form.Select>
          </Col>


        </Row>
        <ButtonGroup aria-label="Filter Books buttons">
          <Button onClick={() => { order('title') }} variant="outline-dark">Titolo</Button>
          <Button onClick={() => { order('asc') }} variant="outline-dark">Prezzo &uarr;</Button>
          <Button onClick={() => { order('desc') }} variant="outline-dark">Prezzo &darr;</Button>
        </ButtonGroup>
        <p className="mt-2">{filteredBooks.length} Libri trovati</p>
        <Row className="mt-3">
          {filteredBooks.map((book) => (
            <Col key={book.asin} xs={12} md={4} xl={3} className="mb-4">
              <SingleBook book={book} selectBook={selectBook} />
            </Col>
          ))}
        </Row>
      </Container>

    </>
  )
}

export default GridBook
