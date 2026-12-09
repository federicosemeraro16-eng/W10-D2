import { useState } from "react";
import { Form, Button } from "react-bootstrap";



const MyForm = ({ sendReview }) => {
  const [newReview, setReview] = useState({ comment: "", rate: "1" })



  const handleChange = (e) => {
    const { name, value } = e.target;
    setReview({ ...newReview, [name]: value });
  };


  return (
    <>
      <Form onSubmit={(e) => {
        e.preventDefault(); sendReview(newReview);
        setReview({ comment: "", rate: "1" })
      }}>
        <Form.Group className="mb-3">
          <Form.Label>Recensione</Form.Label>
          <Form.Control
            as="textarea"
            rows={2}
            name="comment"
            placeholder="Inserisci qui il testo"
            value={newReview.comment}
            onChange={handleChange}
            required
          />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Valutazione</Form.Label>
          <Form.Select name="rate" value={newReview.rate} onChange={handleChange}>
            {["1", "2", "3", "4", "5"].map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </Form.Select>
        </Form.Group>
        <Button type="submit" variant="primary">Invia</Button>

      </Form>


    </>
  )
}

export default MyForm