import { useEffect, useState } from "react";
import { Container, Row, Spinner, Alert } from "react-bootstrap";
import type { Article, ApiResponse } from "./Article";
import SingleArticle from "../components/SingleArticle";

const Home = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("https://api.spaceflightnewsapi.net/v4/articles")
      .then((res) => {
        if (!res.ok) throw new Error("Errore nel caricamento dati");
        return res.json() as Promise<ApiResponse>;
      })
      .then((data) => {
        setArticles(data.results);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <Container className="mt-4">
      <h1 className="mb-4">Spaceflight News</h1>
      {loading && <Spinner animation="border" variant="info" />}
      {error && <Alert variant="danger">{error}</Alert>}
      <Row>
        {articles.map((art) => (
          <SingleArticle key={art.id} article={art} />
        ))}
      </Row>
    </Container>
  );
};

export default Home;
