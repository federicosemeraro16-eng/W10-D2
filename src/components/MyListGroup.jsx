import { ListGroup, Badge, Spinner,Button } from "react-bootstrap";


const MyListGroup=({isLoading,deleteReview,reviews})=>{
  return(
       <>
       <h6 className="mt-4">Recensioni</h6>
        {isLoading && <Spinner animation="border" size="sm" />}
        <ListGroup>
          {reviews.map((review) => (
            <ListGroup.Item key={review._id} className="d-flex align-items-center gap-2">
              <Badge bg="warning" text="dark">{review.rate}</Badge>
              <span className="flex-grow-1">{review.comment}</span>
              <Button variant="outline-danger" size="sm" onClick={() => deleteReview(review._id)}>
                Elimina
              </Button>
            </ListGroup.Item>
          ))}
        </ListGroup>
      </>

  )
}

export default MyListGroup