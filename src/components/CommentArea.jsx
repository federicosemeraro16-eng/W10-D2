import { useState, useEffect } from "react";
import { Token, baseUrl } from "../../config/config.js";
import MyForm from "./MyForm.jsx";
import MyListGroup from "./MyListGroup.jsx";
import { Alert } from "react-bootstrap";


const CommentArea = ({ asinId }) => {
  const [reviews, setReviews] = useState([]);
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);




  useEffect(() => {
    const loadReviews = async () => {
      if (!asinId) return;
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`${baseUrl}/comments/${asinId}`, {
          headers: { Authorization: `Bearer ${Token}` },
        });
        if (!response.ok) throw new Error(`Errore: ${response.status}`);
        const data = await response.json();
        setReviews(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false);
      }
    }
    loadReviews();
  }, [asinId]);

  const sendReview = async (newReview) => {
    if (!asinId) {
      setError('Seleziona un libro per scrivere la recensione');
      return
    }
    setError(null);
    setSuccess(false);
    try {
      const response = await fetch(`${baseUrl}/comments/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${Token}`,
        },
        body: JSON.stringify({ ...newReview, elementId: asinId }),
      });
      if (!response.ok) throw new Error(`Errore: ${response.status}`);
      const saved = await response.json();
      setReviews([...reviews, saved]);
      setSuccess(true)

    } catch (error) {
      setError(error.message)
    }
  };

  const deleteReview = async (id) => {
    setError(null)
    try {
      const response = await fetch(`${baseUrl}/comments/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${Token}` },
      });
      if (!response.ok) throw new Error(`Errore: ${response.status}`);
      setReviews(reviews.filter((r) => r._id !== id))
    } catch (error) {
      setError(error.message)
    }
  };

  return (
    <>
      <MyForm sendReview={sendReview} />
      {success && <Alert variant="success" className="mt-3">Recensione inviata!</Alert>}
      {error && <Alert variant="warning" className="mt-3">{error}</Alert>}
      <MyListGroup deleteReview={deleteReview} reviews={reviews} isLoading={isLoading} />
    </>
  )
}

export default CommentArea
