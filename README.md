# suil-lints
수일이 자주 사용하는 린트 스타일 규칙들을 모아둔 곳
---

## Features
말 그대로 자주 사용하는 린트 스타일 규칙에 대하여 린팅합니다.
이에는 다음 플랫폼이 포함됩니다.

- JS
- TS
- JSX
- TSX
- CSS
- SCSS

### 린팅 스타일
#### JS
- 들여쓰기 4칸
- switch-case 들여쓰기 4칸
- 세미콜론 언제나
- trailing comma 없음 (`{ "a": 0, "b": 1, "c": 2 }`)
- 파일 맨 밑에 언제나 공백 줄 존재
- 무의미한 공백 없음 (trailing spaces)
- object literal 중괄호 좌우 공백 존재 (`{ "a": 0 }`)
- array literal 대괄호 좌우 공백 없음
- key 공백 (`{ "a": 0}`)
    - 좌 없음
    - 후 있음
- 조건문 관련 예약자 공백 (`if()`)
    - 좌 없음
    - 후 없음
- 1TBS (1 True Brace Style) 강제
- 중첩 삼항 연산자 금지
- else에서 return 금지 (early return 선호)
- 미사용 변수는 _로 시작

#### TS
- 타입 주석 좌우 공백 제거 (`const a:number = 0;`)
- any 제약 (REST 매개변수의 any는 제약하지 않습니다.)
- 추론 가능함에도 명시적으로 타입 작성 금지
- case 규칙
    - type-like: PascalCase
    - 클래스 등을 담는 변수: PascalCase
    - 전역 export 상수: SCREAMING_SNAKE_CASE
    - 변수/상수: camelCase
    - key: kebab-case, camelCase
    - 이름 지어진 함수: camelCase, PascalCase (데코레이터용)
    - 변수 함수: camelCase, PascalCase (데코레이터용)
- 멤버 이름 규칙
    - public: _로 시작하지 않음
    - protected: _ 한 개로 시작
    - private: _ 두 개로 시작

## Development
브랜치가 main으로 merge된 경우 자동으로 GitHub Releases에 릴리스되도록 구성해 두었습니다.
변경 사항이 있을 경우 새로운 브랜치를 만든 후 merge하는 방식으로 개발할 수 있습니다.