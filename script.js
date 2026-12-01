const restaurants = {
  korean: [
    { name: "알촌 한양대ERICA점", desc: "한식 · 약매맛 · 매콤치즈알밥 (정문 앞 대표 알밥)", tag: "학생 추천 맛집" },
    { name: "원조공릉동닭한마리", desc: "한식 · 백반 · 칼국수 사동 맛집", tag: "든든한 국물 요리" },
    { name: "돼지표", desc: "한식 · 삼겹살 · 목살 정식", tag: "가성비 백반" },
    { name: "시골순대", desc: "한식 · 순대국 · 막창순대", tag: "사동 맛집" },
    { name: "양푼애등갈비", desc: "한식 · 매운등갈비찜 · 곤드레밥", tag: "학생 추천" }
  ],
  chinese: [
    { name: "마라클럽", desc: "중식 · 마라탕 · 마라샹궈", tag: "오늘은 마라탕" },
    { name: "중화요리 만빈원", desc: "중식 · 짜장면 · 짬뽕", tag: "가성비 중화요리" },
    { name: "아라리마라탕", desc: "중식 · 마라탕 · 꿔바로우", tag: "얼큰한 마라" },
    { name: "홍콩반점0410 안산사동점", desc: "중식 · 짬뽕 · 찹쌀탕수육", tag: "믿고 먹는 맛" }
  ],
  japanese: [
    { name: "카츠오모이 안산점", desc: "일식 · 초밥 · 돈카츠", tag: "추천 메뉴" },
    { name: "오하시", desc: "일식 · 라멘 · 돈부리 덮밥", tag: "일식 한 끼" },
    { name: "스시히어로", desc: "일식 · 회전초밥 · 스시정식", tag: "가성비 스시" }
  ],
  western: [
    { name: "투파인드피터 ERICA점", desc: "양식 · 파스타 · 피자", tag: "데이트 추천" },
    { name: "파스타에반하다", desc: "양식 · 파스타 · 리조또", tag: "파스타 하우스" },
    { name: "롤링파스타 안산한양대점", desc: "양식 · 피자 · 파스타", tag: "가성비 양식" }
  ],
  cafe: [
    { name: "카페 플래닛", desc: "카페 · 커피 · 디저트", tag: "공부하기 좋은 곳" },
    { name: "크로플덕 ERICA점", desc: "카페 · 디저트 · 크로플", tag: "달콤한 카페" },
    { name: "투썸플레이스 한양대ERICA점", desc: "카페 · 케이크 · 음료", tag: "카공 추천" }
  ],
  chicken: [
    { name: "아웃닭 한양대점", desc: "치킨 · 후라이드 · 양념", tag: "저녁 추천" },
    { name: "노랑통닭 안산사동점", desc: "치킨 · 가마솥 순살", tag: "바삭한 치킨" }
  ],
  bunsik: [
    { name: "신전떡볶이 한양대점", desc: "분식 · 떡볶이 · 김밥", tag: "가성비 추천" },
    { name: "동대문엽기떡볶이 안산사동점", desc: "분식 · 매운 떡볶이", tag: "분식 천국" }
  ],
  meat: [
    { name: "돈통구이", desc: "고기 · 삼겹살 · 갈비", tag: "모임 추천" },
    { name: "마포갈매기 한양대점", desc: "고기 · 갈매기살 · 계란크러스트", tag: "고기 먹는 날" }
  ]
};

function renderRestaurants(items, title) {
  const container = document.getElementById('restaurant-list');
  const titleElem = document.getElementById('section-title');
  titleElem.innerText = title;

  if (!items || items.length === 0) {
    container.innerHTML = `<p style="padding: 20px; color: #888;">검색 결과가 없습니다.</p>`;
    return;
  }

  container.innerHTML = items.map(item => `
    <div class="place-card">
      <h3>${item.name}</h3>
      <p>${item.desc}</p>
      ${item.tag ? `<span class="badge">⭐ ${item.tag}</span>` : ''}
    </div>
  `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  const initialData = [
    restaurants.korean[0],
    restaurants.chinese[0],
    restaurants.japanese[0],
    restaurants.western[0]
  ];
  renderRestaurants(initialData, "🔥 인기 맛집 (ERICA 반경 3km)");
});

document.querySelectorAll('.cat-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');

    const category = e.target.getAttribute('data-category');
    const categoryName = e.target.innerText;
    const items = restaurants[category] || [];
    renderRestaurants(items, `📍 ${categoryName} 맛집 목록`);
  });
});

function performSearch() {
  const query = document.getElementById('search-input').value.trim().toLowerCase();
  if (!query) {
    alert("검색어를 입력해 주세요!");
    return;
  }

  let results = [];
  Object.keys(restaurants).forEach(cat => {
    restaurants[cat].forEach(place => {
      if (place.name.toLowerCase().includes(query) || place.desc.toLowerCase().includes(query)) {
        results.push(place);
      }
    });
  });

  renderRestaurants(results, `🔍 '${query}' 검색 결과`);
}

document.getElementById('search-btn').addEventListener('click', performSearch);
document.getElementById('search-input').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') performSearch();
});
