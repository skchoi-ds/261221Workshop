/* 일정 입력 파일. 이 파일만 수정하세요.
 * type: meal | activity | checkin | meeting | move | cafe | free
 * links.naver / links.kakao 를 비워두면 장소명·주소로 자동 검색 링크가 만들어집니다.
 * 수정할 때 쉼표(,)와 따옴표(")가 빠지지 않게 주의하세요. */
window.WORKSHOP_DATA = {
  "sample": false,
  "event": {
    "eyebrow": "SIMULIA MP1 TEAM WORKSHOP",
    "title": "팀 워크숍",
    "startDate": "2026-12-21",
    "endDate": "2026-12-21",
    "location": "서울 · 선정릉",
    "heroImage": "hero.webp"
  },
  "days": [
    {
      "label": "1일차",
      "date": "2026-12-21",
      "items": [
        {
          "start": "10:00",
          "end": "13:30",
          "type": "meeting",
          "title": "SIMULIA MP1 Workshop w/최재환 박사님 & Lunch",
          "headcount": 10,
          "note": "",
          "place": {
            "name": "SIMULIA MP1 Worshop",
            "address": "다쏘시스템코리아 9F",
            "links": {
              "naver": "",
              "kakao": ""
            }
          }
        },
        {
          "start": "14:00",
          "end": "16:00",
          "type": "activity",
          "title": "탁구",
          "headcount": 10,
          "note": "자유 이용",
          "place": {
            "name": "삼성중앙탁구",
            "address": "서울 강남구 삼성로 571 지하2층 1호",
            "links": {
              "naver": "https://naver.me/54L8luIV",
              "kakao": ""
            }
          }
        },
        {
          "start": "16:00",
          "end": "17:00",
          "type": "cafe",
          "title": "카페 테라로사",
          "headcount": 10,
          "note": "",
          "place": {
            "name": "테라로사 포스코센터점",
            "address": "서울 강남구 테헤란로 440 포스코센터 1층",
            "links": {
              "naver": "https://naver.me/Fw7iZtmm",
              "kakao": ""
            }
          }
        },
        {
          "start": "17:00",
          "end": "",
          "type": "meal",
          "title": "저녁 식사",
          "headcount": 10,
          "note": "",
          "place": {
            "name": "속초오징어어시장 선릉역점",
            "address": "서울 강남구 삼성로85길 39 1층 109호",
            "links": {
              "naver": "https://naver.me/Fio7sFbD",
              "kakao": ""
            }
          }
        }
      ]
    }
  ]
};
