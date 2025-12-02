function About() {
  return (
    <div className="about-container">
      <div className="about-content">
        <h1>🎬 Movie Search App</h1>

        <h2>프로젝트 소개</h2>
        <p>
          TMDB API를 활용한 영화 검색 애플리케이션입니다. React와 React Router를
          사용하여 만들었습니다.
        </p>

        <h2>주요 기능</h2>
        <ul>
          <li>인기 영화 목록 조회</li>
          <li>영화 검색</li>
          <li>영화 상세 정보 확인</li>
          <li>반응형 디자인</li>
        </ul>

        <h2>사용 기술</h2>
        <ul>
          <li>React</li>
          <li>React Router</li>
          <li>TMDB API</li>
          <li>CSS3</li>
        </ul>

        <h2>개발자 - Haewoon Kim</h2>
      </div>
    </div>
  );
}

export default About;
