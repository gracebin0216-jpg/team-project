const restaurants = {
  korean: [
    { name: "알촌", desc: "한식 · 약매맛 · 매콤치즈알밥 (정문 앞 대표 알밥)", tag: "학생 추천 맛집", rating: "4.8", comment: "가성비 최고, 혼밥하기 딱 좋아요!" },
    { name: "원조공릉동닭한마리", desc: "한식 · 백반 · 칼국수 사동 맛집", tag: "든든한 국물 요리", rating: "4.0", comment: "진한 국물과 마지막 칼국수 사리가 별미예요." },
    { name: "돼지표", desc: "한식 · 삼겹살 · 목살 정식", tag: "가성비 백반", rating: "3.5", comment: "고기 듬뿍 정식으로 점심 식사하기 좋아요." },
    { name: "시골순대", desc: "한식 · 순대국 · 막창순대", tag: "사동 맛집", rating: "4.0", comment: "잡내 없이 깔끔하고 건더기가 푸짐해요." },
    { name: "양푼애등갈비", desc: "한식 · 매운등갈비찜 · 곤드레밥", tag: "학생 추천", rating: "4.0", comment: "매콤한 등갈비와 곤드레밥 조합이 찰떡이에요." },
    { name: "소담골 오리 마을", desc: "한식 · 오리로스 · 오리주물럭 · 오리탕", tag: "보양식 추천", rating: "3.3", comment: "가족·단체 모임하기 좋고 오리고기가 부드러워요." },
    { name: "교반", desc: "한식 · 한식 정식 · 덮밥", tag: "깔끔한 한 끼", rating: "4.7", comment: "반찬이 정갈하고 든든하게 한 끼 먹기 좋아요." },
    { name: "찌개찌개", desc: "한식 · 김치찌개 · 부대찌개 · 된장찌개", tag: "얼큰한 국물", rating: "3.7", comment: "공깃밥 무한리필 느낌으로 배부르게 먹을 수 있어요." },
    { name: "두루정", desc: "한식 · 두루치기 · 제육볶음", tag: "밥도둑 맛집", rating: "4.0", comment: "불향 가득한 제육과 두루치기가 일품이에요." },
    { name: "한그릇", desc: "한식 · 덮밥 · 비빔밥 · 정식", tag: "혼밥 추천", rating: "3.8", comment: "빠르고 간편하게 한 그릇 뚝딱하기 좋아요." },
    { name: "유가네 닭갈비", desc: "한식 · 철판닭갈비 · 볶음밥", tag: "친구랑 같이", rating: "3.7", comment: "닭갈비 먹고 치즈 볶음밥까지 필수 코스!" },
    { name: "북촌손만두", desc: "한식 · 튀김만두 · 피냉면 · 칼국수", tag: "만두 맛집", rating: "4.5", comment: "바삭한 튀김만두와 시원한 냉면 조합이 최고예요." },
    { name: "일미집", desc: "한식 · 감자탕 · 뼈해장국", tag: "해장 추천", rating: "4.5", comment: "살코기가 부드럽고 국물이 진해서 해장으로 딱이에요." },
    { name: "동아리식당", desc: "한식 · 백반 · 제육 · 가정식", tag: "집밥 느낌", rating: "4.5", comment: "어머니 손맛처럼 푸근하고 양이 넉넉해요." },
    { name: "91콩삼콩나물삼겹살&덮밥", desc: "한식 · 콩나물삼겹살 · 삼겹덮밥", tag: "가성비 고기", rating: "3.7", comment: "아삭한 콩나물과 삼겹살 양념이 잘 어우러져요." },
    { name: "밀숲", desc: "한식 · 사골칼국수 · 수제비 · 만두", tag: "따끈한 면요리", rating: "4.7", comment: "진한 사골 육수 칼국수를 합리적인 가격에 즐겨요." },
    { name: "일미닭갈비파전", desc: "한식 · 춘천닭갈비 · 해물파전", tag: "회식·모임 추천", rating: "4.8", comment: "바삭한 파전이랑 매콤한 닭갈비가 잘 어울려요." }
  ],
  chinese: [
    { name: "홍콩반점0410 안산사동점", desc: "중식 · 짬뽕 · 찹쌀탕수육", tag: "믿고 먹는 맛", rating: "4.0", comment: "불맛 나는 짬뽕과 찹쌀탕수육이 안정적이에요." },
    { name: "도야짬뽕", desc: "중식 · 짬뽕 · 짜장면 · 탕수육", tag: "얼큰 짬뽕", rating: "4.6", comment: "국물이 시원하고 면발이 탱탱해서 든든해요." },
    { name: "탕화쿵푸 마라탕", desc: "중식 · 마라탕 · 마라샹궈 · 꿔바로우", tag: "마라 맛집", rating: "4.5", comment: "취향대로 재료 담고 매운맛 고르기 좋아요." },
    { name: "북경반점", desc: "중식 · 짜장면 · 짬뽕 · 볶음밥", tag: "동네 중식당", rating: "3.8", comment: "기본기 탄탄한 중식 메뉴를 편하게 즐기기 좋아요." },
    { name: "보배반점", desc: "중식 · 짬뽕 · 탕수육 · 중화요리", tag: "모임 추천", rating: "4.5", comment: "바삭한 탕수육과 진한 짬뽕 국물이 잘 어울려요." },
    { name: "팬앤웍", desc: "중식 · 볶음면 · 덮밥 · 아시안 요리", tag: "트렌디 중식", rating: "4.0", comment: "불맛 살린 볶음 요리와 덮밥 메뉴가 깔끔해요." },
    { name: "행복한 짬뽕", desc: "중식 · 짬뽕 · 짜장면 · 탕수육", tag: "얼큰한 한 끼", rating: "4.5", comment: "시원하고 칼칼한 짬뽕 국물이 인상적인 중식당이에요." },
    { name: "대홍훠궈샤브샤브", desc: "중식 · 훠궈 · 샤브샤브 · 중화요리", tag: "모임·특식 추천", rating: "4.6", comment: "취향대로 육수와 재료를 골라 즐기는 훠궈·샤브샤브 맛집!" }
  ],
  japanese: [
    { name: "카츠오모이 안산중앙점", desc: "일식 · 초밥 · 돈카츠", tag: "추천 메뉴", rating: "4.7", comment: "두툼하고 바삭한 돈카츠 식감이 훌륭해요." },
    { name: "에비수", desc: "일식 · 돈카츠 · 덮밥 · 일식 정식", tag: "일식 추천", rating: "3.2", comment: "정갈한 한 상 차림으로 만족스럽게 먹기 좋아요." },
    { name: "백소정", desc: "일식 · 돈카츠 · 마제소바 · 자루소바", tag: "인기 일식", rating: "3.8", comment: "마제소바와 돈카츠 조합이 맛있고 매장도 깔끔해요." },
    { name: "면식당", desc: "일식 · 우동 · 소바 · 면요리", tag: "면 요리 맛집", rating: "3.7", comment: "담백하고 깔끔한 국물 맛이 매력적이에요." },
    { name: "코운즈", desc: "일식 · 돈카츠 · 덮밥 · 정식", tag: "깔끔한 한 끼", rating: "4.0", comment: "고기 식감이 좋고 점심·저녁 모두 무난하게 좋아요." },
    { name: "유메식당", desc: "일식 · 덮밥 · 카츠 · 일본 가정식", tag: "혼밥·친구 추천", rating: "4.8", comment: "분위기가 아늑하고 덮밥 메뉴 구성이 알차요." },
    { name: "담결", desc: "일식 · 일본 가정식 · 덮밥 · 정식", tag: "정갈한 한 끼", rating: "4.6", comment: "깔끔하고 정성스러운 일식 메뉴를 즐기기 좋아요." },
    { name: "은화수식당", desc: "일식 · 돈카츠 · 카레 · 덮밥", tag: "든든한 일식", rating: "4.5", comment: "바삭한 돈카츠와 진한 카레 조합이 만족스러워요." },
    { name: "산쪼메", desc: "일식 · 라멘 · 교자 · 덮밥", tag: "라멘 맛집", rating: "4.6", comment: "진한 국물의 일본 라멘과 사이드 메뉴가 잘 어울려요." }
  ],
  western: [
    { name: "투파인드피터", desc: "양식 · 파스타 · 피자", tag: "데이트 추천", rating: "4.0", comment: "분위기가 좋고 크림·오일 파스타 모두 맛있어요." },
    { name: "파앤피", desc: "양식 · 파스타 · 피자 · 샐러드", tag: "여럿이 가기 좋은 곳", rating: "4.8", comment: "메뉴를 나눠 먹기 좋고 양이 넉넉한 편이에요." },
    { name: "앤의 식탁", desc: "양식 · 파스타 · 리조또 · 브런치", tag: "분위기 맛집", rating: "4.6", comment: "플레이팅이 예쁘고 친구·연인이랑 가기 좋아요." },
    { name: "페퍼로니버튼", desc: "양식 · 피자 · 페퍼로니 피자", tag: "피자 추천", rating: "4.0", comment: "짭짤하고 고소한 페퍼로니가 듬뿍 올라가 있어요." },
    { name: "언니네화덕핏짜", desc: "양식 · 화덕피자 · 파스타", tag: "화덕피자 맛집", rating: "4.0", comment: "담백하고 쫄깃한 화덕 도우 맛이 살아있어요." },
    { name: "피자스쿨", desc: "양식 · 피자 · 오븐스파게티", tag: "가성비 피자", rating: "4.2", comment: "부담 없는 가격에 따뜻하게 즐기기 좋아요." },
    { name: "에뎀", desc: "양식 · 파스타 · 스테이크 · 양식 요리", tag: "특별한 날 추천", rating: "4.7", comment: "차분한 분위기에서 든든한 양식 한 끼 가능해요." },
    { name: "쓰리파스타", desc: "양식 · 파스타 · 리조또", tag: "파스타 맛집", rating: "3.3", comment: "소스 맛이 진하고 파스타 종류가 다양해요." },
    { name: "밀플랜비", desc: "양식 · 샐러드 · 파스타 · 건강식", tag: "가벼운 한 끼", rating: "4.5", comment: "신선하고 균형 잡힌 식단 원할 때 딱 좋아요." },
    { name: "도스마스", desc: "양식 · 브리또 · 타코 · 멕시칸", tag: "멕시칸 한 끼", rating: "4.0", comment: "재료 조합을 골라 먹는 재미와 든든함이 있어요." }
  ],
  cafe: [
    { name: "카페 플래닛", desc: "카페 · 커피 · 디저트", tag: "공부하기 좋은 곳", rating: "4.6", comment: "좌석이 편하고 조용해서 과제하기 좋아요." },
    { name: "투썸플레이스", desc: "카페 · 케이크 · 음료", tag: "카공 추천", rating: "4.5", comment: "매장이 넓고 케이크 디저트 종류가 많아요." },
    { name: "블루포트", desc: "카페 · 커피 · 음료 · 디저트", tag: "감성 카페", rating: "4.6", comment: "커피 맛이 깔끔하고 쉬어가기 좋은 곳이에요." },
    { name: "오가다", desc: "카페 · 전통차 · 스무디 · 디저트", tag: "건강 음료 추천", rating: "4.5", comment: "커피 대신 상큼하거나 따뜻한 차 마시기 좋아요." },
    { name: "모모커피", desc: "카페 · 원두커피 · 라떼 · 디저트", tag: "커피 맛집", rating: "4.6", comment: "고소한 커피 향이 좋아서 식후에 들르기 딱이에요." },
    { name: "코지홀리데이", desc: "카페 · 커피 · 디저트 · 음료", tag: "여유로운 카페", rating: "4.6", comment: "이름처럼 아늑한 느낌으로 대화하기 좋아요." },
    { name: "스타벅스", desc: "카페 · 커피 · 프라푸치노 · 디저트", tag: "카공·모임 필수", rating: "4.6", comment: "메뉴 선택지가 넓고 자리 잡기 편한 곳이에요." },
    { name: "쥬씨", desc: "카페 · 생과일주스 · 음료", tag: "상큼한 한 잔", rating: "4.4", comment: "시원한 생과일주스를 가성비 있게 마시기 좋아요." },
    { name: "피노누아", desc: "카페 · 커피 · 디저트 · 음료", tag: "분위기 카페", rating: "4.6", comment: "차분하게 음료 즐기며 쉬기 좋은 카페예요." },
    { name: "메가카피", desc: "카페 · 아메리카노 · 대용량 음료 · 디저트", tag: "가성비 대용량", rating: "4.5", comment: "양이 넉넉하고 가격 착해서 자주 찾게 돼요." },
    { name: "요거프레소", desc: "카페 · 요거트 아이스크림 · 음료 · 디저트", tag: "달콤 시원", rating: "4.5", comment: "요거트 메뉴와 디저트를 달달하게 즐기기 좋아요." },
    { name: "우지커피", desc: "카페 · 말차 · 커피 · 음료", tag: "말차 덕후 추천", rating: "4.6", comment: "진한 말차 풍미를 좋아하는 분들께 추천해요." },
    { name: "카페마루", desc: "카페 · 커피 · 음료 · 디저트", tag: "동네 카페", rating: "4.5", comment: "편안하게 들러 커피 한 잔 하기 좋은 곳이에요." }
  ],
  fastfood: [
    { name: "아웃닭 한양대점", desc: "패스트푸드 · 후라이드 · 양념치킨", tag: "저녁 추천", rating: "4.6", comment: "감자튀김이 산더미처럼 나와서 여럿이 가기 좋아요." },
    { name: "노랑통닭 안산사동점", desc: "패스트푸드 · 가마솥 순살치킨", tag: "바삭한 치킨", rating: "4.5", comment: "짜지 않고 바삭한 순살 3종 세트가 인기예요." },
    { name: "뉴욕버거", desc: "패스트푸드 · 수제버거 · 감자튀김", tag: "가성비 버거", rating: "4.0", comment: "패티가 두툼하고 세트로 든든하게 먹기 좋아요." },
    { name: "써브웨이", desc: "패스트푸드 · 샌드위치 · 샐러드", tag: "간편 한 끼", rating: "4.0", comment: "원하는 속재료로 골라 담는 신선한 샌드위치!" },
    { name: "슈퍼크리스피", desc: "패스트푸드 · 크리스피 치킨 · 버거", tag: "바삭함 최고", rating: "4.6", comment: "튀김옷이 바삭하고 치킨 메뉴가 깔끔해요." },
    { name: "대학통닭", desc: "패스트푸드 · 옛날통닭 · 치킨", tag: "가성비 통닭", rating: "3.8", comment: "바삭한 옛날통닭을 학생 가격에 즐기기 좋아요." },
    { name: "미쳐버린파닭", desc: "패스트푸드 · 파닭 · 순살치킨", tag: "파닭 맛집", rating: "4.6", comment: "알싸한 파채와 달콤짭짤한 소스가 잘 어울려요." },
    { name: "교촌", desc: "패스트푸드 · 허니콤보 · 간장치킨", tag: "믿고 먹는 치킨", rating: "4.8", comment: "단짠단짠 허니콤보와 웨지감자 조합은 실패 없어요." },
    { name: "굽네치킨", desc: "패스트푸드 · 오븐구이 치킨 · 고추바사삭", tag: "담백한 치킨", rating: "4.6", comment: "기름기 쫙 뺀 고추바사삭과 마블링 소스가 별미예요." },
    { name: "버거킹", desc: "패스트푸드 · 와퍼 · 햄버거 세트", tag: "든든한 버거", rating: "4.6", comment: "불맛 나는 패티와 큼직한 와퍼로 배부르게 먹기 좋아요." }
  ],
  bunsik: [
    { name: "신전떡볶이 한양대점", desc: "분식 · 떡볶이 · 김밥", tag: "가성비 추천", rating: "3.9", comment: "매콤한 국물 떡볶이에 치즈김밥 찍어 먹으면 최고!" },
    { name: "동대문엽기떡볶이 안산사동점", desc: "분식 · 매운 떡볶이", tag: "분식 천국", rating: "4.8", comment: "스트레스 풀리는 매운맛과 주먹김밥 조합 추천!" },
    { name: "명가떡볶이", desc: "분식 · 즉석떡볶이 · 튀김 · 순대", tag: "추억의 맛", rating: "4.6", comment: "달짝지근 매콤한 양념과 튀김 조합이 중독성 있어요." },
    { name: "김밥천국", desc: "분식 · 김밥 · 라면 · 돈까스", tag: "가성비 분식", rating: "3.8", comment: "메뉴가 다양하고 빠르고 저렴하게 한 끼 해결하기 좋아요." },
    { name: "행컵", desc: "분식 · 컵밥 · 덮밥 · 분식", tag: "혼밥 추천", rating: "4.5", comment: "간편하게 한 컵으로 든든하게 채우기 좋아요." },
    { name: "이삭토스트", desc: "분식 · 토스트 · 음료", tag: "아침·간식 추천", rating: "4.0", comment: "달콤한 특제 소스와 갓 구운 토스트가 수업 전 딱이에요." },
    { name: "김밥큐", desc: "분식 · 김밥 · 분식류", tag: "간편 한 끼", rating: "4.0", comment: "속이 알찬 김밥과 분식 메뉴를 부담 없이 즐겨요." },
    { name: "더빱집", desc: "분식 · 컵밥 · 덮밥 · 떡볶이", tag: "학생 인기", rating: "4.5", comment: "푸짐한 밥 메뉴와 분식을 같이 즐기기 좋아요." },
    { name: "참새방앗간", desc: "분식 · 떡볶이 · 튀김 · 분식", tag: "동네 분식집", rating: "3.2", comment: "정겨운 분위기에 간식처럼 들르기 좋은 분식집이에요." },
    { name: "천서방김밥", desc: "분식 · 김밥 · 라면 · 우동", tag: "김밥 맛집", rating: "4.8", comment: "재료가 신선하고 김밥 한 줄만 먹어도 든든해요." },
    { name: "셀분식", desc: "분식 · 떡볶이 · 순대 · 라면", tag: "가성비 분식", rating: "3.0", comment: "학생들이 부담 없이 찾기 좋은 깔끔한 분식집이에요." },
    { name: "바비든든", desc: "분식 · 덮밥 · 컵밥 · 분식", tag: "든든한 한 끼", rating: "3.0", comment: "이름처럼 한 그릇 먹고 나면 속이 꽉 차는 느낌이에요." }
  ],
  meat: [
    { name: "돈통구이", desc: "고기 · 삼겹살 · 갈비", tag: "모임 추천", rating: "4.0", comment: "고기 질이 좋고 회식이나 동기 모임하기 좋아요." },
    { name: "마포갈매기 한양대점", desc: "고기 · 갈매기살 · 계란크러스트", tag: "고기 먹는 날", rating: "4.5", comment: "불판 테두리 계란크러스트와 갈매기살이 별미예요." },
    { name: "기찬고기", desc: "고기 · 삼겹살 · 목살 · 구이", tag: "가성비 고기", rating: "3.5", comment: "두툼한 고기 육즙이 살아있고 동기들과 가기 좋아요, 가성비 맛집!" },
    { name: "이서식당", desc: "고기 · 고기구이 · 식사류", tag: "고기 맛집", rating: "4.8", comment: "깔끔한 반찬과 함께 고기를 맛있게 즐길 수 있어요." },
    { name: "닭요리하는남자", desc: "고기 · 숯불닭갈비 · 닭구이", tag: "색다른 고기", rating: "3.3", comment: "담백하고 불향 가득한 닭구이 요리가 매력적이에요." },
    { name: "돼지우리", desc: "고기 · 삼겹살 · 돼지고기 특수부위", tag: "회식·모임 추천", rating: "3.4", comment: "푸짐한 양과 정겨운 분위기로 여럿이 모이기 좋아요." }
  ]
};

const FAVORITES_KEY = 'campus_hankki_favorites';
let currentItems = [];
let currentTitle = '';
let currentIsRandom = false;

function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function saveFavorites(list) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(list));
  updateFavoriteBtnCount();
}

function isFavorite(name) {
  return getFavorites().includes(name);
}

function toggleFavorite(name) {
  let favs = getFavorites();
  if (favs.includes(name)) {
    favs = favs.filter(item => item !== name);
  } else {
    favs.push(name);
  }
  saveFavorites(favs);

  if (currentTitle.startsWith('❤️ 내 찜 목록')) {
    showFavorites();
  } else {
    renderRestaurants(currentItems, currentTitle, currentIsRandom);
  }
}

function updateFavoriteBtnCount() {
  const favBtn = document.getElementById('favorite-list-btn');
  if (favBtn) {
    const count = getFavorites().length;
    favBtn.innerText = `❤️ 내 찜 목록 (${count})`;
  }
}

function showFavorites() {
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  const favNames = getFavorites();
  const allPlaces = Object.values(restaurants).flat();
  const favPlaces = allPlaces.filter(place => favNames.includes(place.name));
  renderRestaurants(favPlaces, `❤️ 내 찜 목록 (${favPlaces.length}곳)`);
}

function showAllRestaurants() {
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  const allPlaces = Object.values(restaurants).flat();
  renderRestaurants(allPlaces, `📋 전체 맛집 목록 (${allPlaces.length}곳)`);
}

function sortByRatingDesc() {
  const baseList = (currentItems && currentItems.length > 0)
    ? [...currentItems]
    : Object.values(restaurants).flat();

  const sorted = baseList.sort((a, b) => parseFloat(b.rating || 0) - parseFloat(a.rating || 0));
  const nextTitle = currentTitle.includes('(별점순)')
    ? currentTitle
    : `${currentTitle || '맛집 목록'} (별점순)`;
  renderRestaurants(sorted, nextTitle, false);
}

function renderRestaurants(items, title, isRandom = false) {
  currentItems = items;
  currentTitle = title;
  currentIsRandom = isRandom;

  const container = document.getElementById('restaurant-list');
  const titleElem = document.getElementById('section-title');
  if (!container || !titleElem) return;
  titleElem.innerText = title;

  if (!items || items.length === 0) {
    const emptyMsg = title.startsWith('❤️ 내 찜 목록')
      ? '아직 찜한 식당이 없습니다. 식당 카드의 ♡ 버튼을 눌러 찜해 보세요!'
      : '검색 결과가 없습니다.';
    container.innerHTML = `<p style="padding: 20px; color: #888;">${emptyMsg}</p>`;
    return;
  }

  container.innerHTML = items.map(item => {
    const liked = isFavorite(item.name);
    const safeName = item.name.replace(/'/g, "\\'");
    const menuUrl = `menu.html?name=${encodeURIComponent(item.name)}`;
    return `
      <div class="place-card" style="${isRandom ? 'border: 2px solid #ff6b35; background-color: #fff9f5; box-shadow: 0 4px 12px rgba(255, 107, 53, 0.2);' : ''}">
        ${isRandom ? `<div style="color: #ff6b35; font-weight: bold; font-size: 0.85em; margin-bottom: 6px;">🎉 오늘의 운명 메뉴 당첨!</div>` : ''}
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
          <h3 style="margin: 0;">${item.name}</h3>
          <div style="display: flex; align-items: center; gap: 8px; flex-shrink: 0;">
            ${item.rating ? `<span style="color: #ff9800; font-weight: bold;">★ ${item.rating}</span>` : ''}
            <button type="button" onclick="toggleFavorite('${safeName}')" title="찜하기" style="background: none; border: none; font-size: 1.3em; cursor: pointer; color: ${liked ? '#e63946' : '#bbb'}; padding: 0 2px; line-height: 1;">
              ${liked ? '♥' : '♡'}
            </button>
          </div>
        </div>
        <p>${item.desc}</p>
        ${item.comment ? `<p style="font-size: 0.9em; color: #555; margin-top: 6px;">💬 "${item.comment}"</p>` : ''}
        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 10px; gap: 8px;">
          ${item.tag ? `<span class="badge">⭐ ${item.tag}</span>` : '<span></span>'}
          <a href="${menuUrl}" style="background-color: #1e3a8a; color: white; text-decoration: none; padding: 6px 12px; border-radius: 8px; font-size: 0.85em; font-weight: bold;">🍽️ 메뉴 보기</a>
        </div>
      </div>
    `;
  }).join('');
}

function pickRandomRestaurant() {
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  const allPlaces = Object.values(restaurants).flat();
  const randomPlace = allPlaces[Math.floor(Math.random() * allPlaces.length)];
  renderRestaurants([randomPlace], "🎲 오늘 뭐 먹지? 랜덤 추천 결과!", true);
}

document.addEventListener('DOMContentLoaded', () => {
  const listContainer = document.getElementById('restaurant-list');
  if (!listContainer) return;

  document.querySelectorAll('.cat-btn').forEach(btn => {
    if (btn.getAttribute('data-category') === 'chicken' || btn.innerText.includes('치킨')) {
      btn.setAttribute('data-category', 'fastfood');
      btn.innerText = btn.innerText.includes('🍗') ? '🍔 패스트푸드' : '패스트푸드';
    }
  });

  const initialData = [
    restaurants.korean[0],
    restaurants.chinese[0],
    restaurants.japanese[0],
    restaurants.western[0]
  ];
  renderRestaurants(initialData, "🔥 인기 맛집 (ERICA 반경 3km)");

  const catContainer = document.querySelector('.category-buttons');
  if (catContainer) {
    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.innerText = '📋 전체 보기';
    allBtn.style.cssText = 'background-color: #eef2ff; color: #1e3a8a; border: 1.5px solid #1e3a8a; border-radius: 20px; padding: 8px 14px; font-weight: bold; cursor: pointer;';
    allBtn.addEventListener('click', showAllRestaurants);
    catContainer.appendChild(allBtn);

    const sortBtn = document.createElement('button');
    sortBtn.type = 'button';
    sortBtn.innerText = '⭐ 별점순';
    sortBtn.style.cssText = 'background-color: #fff8e1; color: #d97706; border: 1.5px solid #f59e0b; border-radius: 20px; padding: 8px 14px; font-weight: bold; cursor: pointer;';
    sortBtn.addEventListener('click', sortByRatingDesc);
    catContainer.appendChild(sortBtn);

    const favBtn = document.createElement('button');
    favBtn.type = 'button';
    favBtn.id = 'favorite-list-btn';
    favBtn.innerText = `❤️ 내 찜 목록 (${getFavorites().length})`;
    favBtn.style.cssText = 'background-color: #fff0f3; color: #e63946; border: 1.5px solid #e63946; border-radius: 20px; padding: 8px 14px; font-weight: bold; cursor: pointer;';
    favBtn.addEventListener('click', showFavorites);
    catContainer.appendChild(favBtn);

    const randomBtn = document.createElement('button');
    randomBtn.type = 'button';
    randomBtn.innerText = '🎲 오늘 뭐 먹지?';
    randomBtn.style.cssText = 'background-color: #ff6b35; color: #fff; border: none; border-radius: 20px; padding: 8px 14px; font-weight: bold; cursor: pointer;';
    randomBtn.addEventListener('click', pickRandomRestaurant);
    catContainer.appendChild(randomBtn);
  }
});

document.querySelectorAll('.cat-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');

    let category = e.target.getAttribute('data-category');
    if (category === 'chicken') category = 'fastfood';
    const categoryName = e.target.innerText;
    const items = restaurants[category] || [];
    renderRestaurants(items, `📍 ${categoryName} 맛집 목록`);
  });
});

function performSearch() {
  const rawQuery = document.getElementById('search-input').value.trim().toLowerCase();
  if (!rawQuery) {
    alert("검색어를 입력해 주세요!");
    return;
  }

  const locationKeywords = ['한양대', '한양대학교', '에리카', 'erica', '안산', '사동', '맛집'];
  const tokens = rawQuery.split(/\s+/).filter(Boolean);
  const meaningfulTokens = tokens.filter(token => !locationKeywords.includes(token));

  const allPlaces = Object.values(restaurants).flat();

  if (meaningfulTokens.length === 0) {
    renderRestaurants(allPlaces, `🔍 '${rawQuery}' 검색 결과 (${allPlaces.length}곳)`);
    return;
  }

  let results = allPlaces.filter(place => {
    const searchableText = [
      place.name,
      place.desc,
      place.comment || '',
      place.tag || '',
      '한양대 에리카 erica 안산 사동'
    ].join(' ').toLowerCase().replace(/\s+/g, '');

    return meaningfulTokens.every(token => searchableText.includes(token));
  });

  renderRestaurants(results, `🔍 '${rawQuery}' 검색 결과`);
}

const searchBtn = document.getElementById('search-btn');
const searchInput = document.getElementById('search-input');
if (searchBtn) searchBtn.addEventListener('click', performSearch);
if (searchInput) {
  searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') performSearch();
  });
}
