import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { Container, Image, Spinner } from "react-bootstrap";
import type { Article } from "./Article";

const ArticleDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [article, setArticle] = useState<Article | null>(null);

  useEffect(() => {
    fetch(`https://api.spaceflightnewsapi.net/v4/articles/${id}`)
      .then((res) => res.json())
      .then((data) => setArticle(data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!article) return <Spinner animation="grow" className="m-5" />;

  return (
    <Container className="my-5 text-center">
      <Image
        src={article.image_url}
        fluid
        rounded
        className="mb-4 shadow"
        style={{ maxHeight: "500px" }}
      />
      <h1>{article.title}</h1>
      <p className="text-muted">
        Pubblicato il: {new Date(article.published_at).toLocaleString()}
      </p>
      <hr />
      <p className="lead text-start">{article.summary}</p>
      <div className="mt-4">
        <a
          href={article.url}
          target="_blank"
          rel="noreferrer"
          className="btn btn-success me-2"
        >
          Vai all'articolo originale
        </a>
        <Link to="/" className="btn btn-secondary">
          Torna alla Home
        </Link>
      </div>
    </Container>
  );
};

export default ArticleDetail;
