import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/News.css";
import SessionItem from "../components/SessionItem";
import { API_BASE_URL, USE_MOCK, mediaUrl } from "../lib/api";
import { mockNews } from "../data/mockData";
import fallbackImage from "../img/clubExample.png";

const STATUS_STYLE = {
  News_to_come: { label: "참여가능", color: "rgba(0, 111, 238, 0.6)" },
  News_past: { label: "완료활동", color: "rgba(245, 165, 36, 0.6)" },
};

// 백엔드 /news/ 응답을 화면에서 쓰는 모양으로 바꿉니다.
const toSessionItem = (news) => {
  const style = STATUS_STYLE[news.news_type] || STATUS_STYLE.News_past;
  const date = news.created_at ? news.created_at.slice(0, 10).replaceAll("-", ".") : "";
  return {
    id: news.id,
    image: news.images && news.images.length > 0 ? mediaUrl(news.images[0]) : fallbackImage,
    title: news.title,
    category: news.club_code,
    content: news.content,
    status: `${style.label} ${date}`.trim(),
    statusColor: style.color,
  };
};

function News() {
  const [sessionData, setSessionData] = useState(USE_MOCK ? mockNews : []);
  const [loading, setLoading] = useState(!USE_MOCK);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (USE_MOCK) return;
    const fetchData = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/news/`);
        const list = response.data.results || response.data || [];
        setSessionData(list.map(toSessionItem));
      } catch (err) {
        console.error("소식 불러오기 실패:", err);
        setError("소식을 불러오지 못했습니다.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const itemsPerPage = 5;
  const [currentPage, setCurrentPage] = useState(0);
  const currentItems = sessionData.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  const handlePageClick = (pageIndex) => setCurrentPage(pageIndex);

  return (
    <>
      <div className="session-news-page">
        <div className="session-header">
          <h1 className="session-title">동아리에서 이뤄진 활동을 여기서 확인하세요!</h1>
          <p className="session-description">
            다가올 소식과 지난 소식에서 동아리가 진행했던 다양한 활동과 앞으로의
            행사 일정을 한눈에 확인하며, 함께할 멋진 경험들을 미리 만나보세요.
          </p>
        </div>
        <div className="session-list">
          {loading && <div>로딩 중...</div>}
          {error && <div>{error}</div>}
          {!loading && !error && sessionData.length === 0 && <div>소식이 없습니다.</div>}
          {currentItems.map((news) => (
            <SessionItem
              key={news.id}
              id={news.id}
              image={news.image}
              title={news.title}
              category={news.category}
              content={news.content}
              status={news.status}
              statusColor={news.statusColor}
            />
          ))}
        </div>
        <div className="pagination">
          {Array.from(
            { length: Math.ceil(sessionData.length / itemsPerPage) },
            (_, index) => (
              <button
                key={index}
                onClick={() => handlePageClick(index)}
                className={`page-number ${index === currentPage ? "active" : ""}`}
              >
                {index + 1}
              </button>
            )
          )}
        </div>
      </div>
    </>
  );
}

export default News;
