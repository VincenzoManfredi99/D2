import { Card, Button, Col } from "react-bootstrap";
import type { Article } from "./Article";
import { Link } from "react-router";

interface SingleArticleProps {
  article: Article;
}

const SingleArticle = ({ article }: SingleArticleProps) => {
  return (
    <Col xs={12} md={4} className="mb-4">
      <Card className="h-100 shadow-sm">
        <Card.Img
          variant="top"
          src={article.image_url}
          style={{ height: "200px", objectFit: "cover" }}
        />
        <Card.Body className="d-flex flex-column">
          <Card.Title className="text-truncate">{article.title}</Card.Title>
          <Card.Text className="text-muted small">
            {new Date(article.published_at).toLocaleDateString()} -{" "}
            {article.news_site}
          </Card.Text>
          <Card.Text className="line-clamp-3">
            {article.summary.substring(0, 100)}...
          </Card.Text>
          <Link to={`/article/${article.id}`} className="mt-auto">
            <Button variant="outline-primary">Leggi di più</Button>
          </Link>
        </Card.Body>
      </Card>
    </Col>
  );
};

export default SingleArticle;
