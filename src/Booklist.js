
import React, { useEffect, useState } from "react";
import {
  Container,
  Input,
  Button,
  Spinner,
  Row,
  Col,
  Card,
  CardBody,
  CardImg,
  CardTitle,
  CardSubtitle,
} from "reactstrap";

function BookList() {
  const [bookTitle, setBookTitle] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(()=>{
    ViewBooks();
  },[])

  const ViewBooks = async () => {
    try {
      const response = await fetch(
        `https://openlibrary.org/search.json?title=${encodeURIComponent("tamil")}`
      );
      const data = await response.json();
      setBooks(data.docs || []);
    } catch (error) {
      console.error("Error fetching books:", error);
    } finally {
      setLoading(false);
    }
  };
  const fetchBooks = async () => {
    if (!bookTitle.trim()) return;
    setLoading(true);
    try {
      const response = await fetch(
        `https://openlibrary.org/search.json?title=${encodeURIComponent(bookTitle)}`
      );
      const data = await response.json();
      setBooks(data.docs || []);
    } catch (error) {
      console.error("Error fetching books:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleReset=()=>{
    setBookTitle("");
    ViewBooks([]);
    localStorage.clear();
  }

  const getCoverUrl = (cover_i) => {
    return cover_i
      ? `https://covers.openlibrary.org/b/id/${cover_i}-M.jpg`
      : "https://via.placeholder.com/128x180?text=No+Cover";
  };

  return (
    <Container className="mt-4">
      <h2 className="mb-4 text-center">📚 Explor your Reads</h2>

      <Row className="mb-3">
        <Col md="2"></Col>
        <Col md="5">
          <Input
            placeholder="Enter book title..."
            value={bookTitle}
            onChange={(e) => setBookTitle(e.target.value)}
          />
        </Col>
        <Col md="2">
          <Button color="success" block  onClick={fetchBooks}>
            <i className="fa fa-search"></i> Find
          </Button>
        </Col>
        <Col md="2">
          <Button color="primary" block  onClick={handleReset}>
            <i className="fa fa-refresh"></i> Reset
          </Button>
        </Col>
      </Row>

      {loading && (
        <div className="text-center mb-3">
          <Spinner color="primary" /> <span>Loading...</span>
        </div>
      )}

      <Row>

        {books.filter((book) => book.cover_i).slice(0, 50).map((book, index) => (
          <Col sm="6" md="4" lg="3" key={index} className="mb-4">

            <Card>
              <CardImg
                top
                width="100%"
                height="250"
                src={getCoverUrl(book.cover_i)}
                alt={book.title}
              />
              <CardBody>
                <CardTitle tag="h5">{book.title}</CardTitle>
                {book.author_name && (
                  <CardSubtitle className="text-muted" tag="h6">
                    {book.author_name.join(", ")}
                  </CardSubtitle>
                )}
                <Button
          color="warning"
          onClick={() =>
            window.open(`https://openlibrary.org${book.key}`, "_blank")
          }
        >
          View / Read
        </Button>
              </CardBody>
            </Card>
            
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default BookList;
