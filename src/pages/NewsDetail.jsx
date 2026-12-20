import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "../styles/NewsDetail.css";
import { API_BASE_URL, USE_MOCK, mediaUrl } from "../lib/api";
import { mockNewsDetail } from "../data/mockData";

// 백엔드 /news/:id/ 응답을 화면에서 쓰는 모양으로 바꿉니다.
const toDetail = (news) => ({
  title: news.title,
  author: news.club_code,
  created_at: news.created_at ? news.created_at.slice(0, 10).replaceAll("-", ".") : "",
  images: (news.images || []).map(mediaUrl),
  paragraphs: (news.content || "").split(/\n\s*\n/),
});

function NewsDetail() {
  const { news_id } = useParams();
  const [newsData, setNewsData] = useState(USE_MOCK ? mockNewsDetail : null);
  const [loading, setLoading] = useState(!USE_MOCK);
  const [error, setError] = useState(null);
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    if (USE_MOCK) return;
    const fetchNewsData = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/news/${news_id}/`);
        setNewsData(toDetail(response.data));
      } catch (err) {
        console.error("소식 상세 불러오기 실패:", err);
        setError("소식을 불러오지 못했습니다.");
      } finally {
        setLoading(false);
      }
    };
    fetchNewsData();
  }, [news_id]);

  if (loading) return <div>로딩 중...</div>;
  if (error) return <div>{error}</div>;

  const images = newsData.images;

  const handlePrevImage = () => {
    setCurrentImage((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setCurrentImage((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <>
      <div className="session-detail-container">
        <h1 className="session-detail-title">{newsData.title}</h1>
        <p className="session-detail-meta">
          작성자: {newsData.author} 작성일: {newsData.created_at}
        </p>
        {images.length > 0 && (
          <div className="session-detail-image-gallery">
            <img src={images[currentImage]} alt={`Gallery ${currentImage + 1}`} className="session-detail-gallery-image" />
            <div className="session-detail-image-controls">
              <button onClick={handlePrevImage}>&lt;</button>
              <span>
                {currentImage + 1}/{images.length}
              </span>
              <button onClick={handleNextImage}>&gt;</button>
            </div>
          </div>
        )}
        <p className="session-detail-content">
          {newsData.paragraphs.map((text, i) => (
            <React.Fragment key={i}>
              {i > 0 && (
                <>
                  <br />
                  <br />
                </>
              )}
              {text}
            </React.Fragment>
          ))}
        </p>
      </div>
    </>
  );
}

export default NewsDetail;
