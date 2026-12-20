import React, { useState, useEffect } from "react";
import axios from "axios";
import Header from "../components/Header";
import NoticeItem from "../components/NoticeItem";
import Filter from "../components/Filter/Filter";
import { API_BASE_URL, USE_MOCK } from "../lib/api";
import { mockRecruits } from "../data/mockData";
import fallbackImage from "../img/clubExample.png";
import "../styles/Recruit.css";

function Recruit() {
  const [recruitData, setRecruitData] = useState(USE_MOCK ? mockRecruits : []);
  const [loading, setLoading] = useState(!USE_MOCK);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (USE_MOCK) return;
    const fetchData = async () => {
      const token = localStorage.getItem("token");
      try {
        const response = await axios.get(`${API_BASE_URL}/recruit/`, {
          headers: token ? { Authorization: `Token ${token}` } : {},
        });
        setRecruitData(response.data.result || []);
      } catch (err) {
        console.error("모집 공고 불러오기 실패:", err.response?.data || err.message);
        setError("모집 공고 데이터를 불러오지 못했습니다.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 8;

  const totalPages = Math.ceil(Math.max(recruitData.length, 1) / itemsPerPage);
  const currentItems = recruitData.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  const handlePageClick = (pageIndex) => setCurrentPage(pageIndex);

  const renderPageNumbers = () => {
    const pages = [];
    for (let i = 0; i < totalPages; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => handlePageClick(i)}
          className={`page-number ${currentPage === i ? "active" : ""}`}
        >
          {i + 1}
        </button>
      );
    }
    return pages;
  };

  return (
    <>
      <div className="notice-page">
        <div className="filter-container">
          <Filter
            totalNotices={recruitData.length || 0}
            onReset={() => console.log("초기화")}
            onSortChange={(e) => console.log("정렬 변경:", e.target.value)}
            onFilterChange={(e) => console.log("필터 변경:", e.target.checked)}
          />
        </div>
        <div className="notice-content">
          <div className="notice-grid">
            {loading ? (
              <div>로딩 중입니다...</div>
            ) : error ? (
              <div>{error}</div>
            ) : recruitData.length > 0 ? (
              currentItems.map((item) => (
                <NoticeItem
                  key={item.id}
                  id={item.id}
                  image={item.images && item.images.length > 0 ? item.images[0].image_url : fallbackImage}
                  clubName={item.club_code || "동아리"}
                  deadline={`D-${item.d_day}`}
                  title={item.title}
                />
              ))
            ) : (
              <div>모집 공고가 없습니다.</div>
            )}
          </div>
          {/* <div className="pagination">{renderPageNumbers()}</div> */}
        </div>
      </div>
    </>
  );
}

export default Recruit;
