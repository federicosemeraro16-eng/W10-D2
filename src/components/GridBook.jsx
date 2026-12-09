import { useState } from 'react'
import fantasy from '../data/fantasy.json'
import './App.css'

function GridBook() {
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

    </>
  )
}

export default GridBook
