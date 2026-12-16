# 개요
루엔(Luen / Ruhe)은 ‘휴식의 한 잔’을 콘셉트로 한 가상의 블렌딩 잎차 브랜드다. 방문자가 자기 취향에 맞는 블렌드를 발견하고, 짧은 휴식에 차 한 잔을 즐길 수 있도록 소개한다.

# 기획 범위

- **브랜드와 대상:** 루엔은 가상의 블렌딩 잎차 브랜드다. 주요 방문자는 학생과 직장인, 그리고 차를 즐기는 사람들로 잡았다.

- **전체 페이지 구성:** 메인(`index.html`)은 히어로를 포함한 섹션 4개(`main-visual-slider`, `main-story`, `main-sellers`, `main-promotion`)로 만들었다. 문의(`contact.html`)는 필수 입력 3개(name, email, message), 에러 메시지, 성공 모달로 만들었다.

# 페이지 구조

## 메인 페이지 `index.html`

| 순서 | 메인 섹션 | 방문자가 보는 내용 |
| - | - | - |
| 1 | 첫 화면 | 찻잔과 찻잎을 담은 넓은 배경 사진 두 장(라벤더 얼그레이, 버터플라이피)이 페이드로 바뀌는 hero. 제목(`LAVENDER EARL GREY`, `BLUE BUTTERFLY PEA`)과 소개 문구, `DISCOVER MORE` 버튼으로 구성. |
| 2 | 브랜드 이야기 | 브랜드 소개를 짧은 문장으로 보여 준다. PC에서는 큰 사진과 작은 사진이 스크롤에 따라 위아래로 움직인다. |
| 3 | 블렌드 컬렉션 | 잎차 4가지를 사진과 짧은 소개 문구로 한 장씩 보여 준다. |
| 4 | 할인 상품 | 상품 카드마다 사진, 정가, 할인가를 비교해 보여 준다. 한 화면에 보이는 카드 수는 PC 4개, 모바일 6개(3열 × 2줄)다. |

## 문의 페이지 `contact.html`

필수 입력은 **이름, 이메일, 문의 내용** 세 가지다. 비어 있거나 이메일 형식이 틀리면 해당 입력란 위에 에러 문구가 나온다. 세 항목이 모두 맞으면 성공 모달이 열리고, 닫기 버튼을 누르면 폼으로 돌아간다. 문의 내용은 실제로 전송하지 않는다.

# 와이어프레임

![루엔 메인과 문의 페이지 초기 와이어프레임](visualize\:fde1_bGliZmlsZV9sYUotYjROSkw4UnZOeUphbzVoVUtR_FileDrive_e299e701c1008191be2452d98624dd35)

# 라이브러리와 필수 기능

**라이브러리: Swiper, GSAP.** 블렌드 컬렉션은 Swiper로 만들어 이전·다음 버튼으로 카드를 넘겨 볼 수 있다. 모바일에서는 손가락으로 밀어서 넘길 수 있고, 작은 화면에서도 사진과 설명을 한 장씩 읽을 수 있다. GSAP는 브랜드 이야기의 스크롤 애니메이션과 모바일 메뉴가 열릴 때의 움직임에 썼다.

| 필수 기능 | 위치와 확인 기준 |
| - | - |
| 반응형과 햄버거 메뉴 | 두 페이지를 PC, 태블릿, 모바일에서 열어도 콘텐츠가 잘리거나 가로로 넘치지 않는다. 모바일에서는 공통 헤더의 햄버거 버튼으로 메뉴를 열고 닫는다. |
| 다크모드 | 두 페이지 공통 헤더의 토글 버튼으로 배경, 글자, 카드, 폼, 모달 색을 한꺼번에 바꾼다. 어두운 화면에서도 글자가 잘 읽히는 색을 골랐다. |
| 폼 검증 | 문의 페이지에서 세 필수 항목을 검사한다. 빈 값이나 잘못된 이메일 형식을 해당 입력란 위에서 알려준다. |
| 성공 모달 | 문의 페이지에서 검증을 통과하면 화면 중앙에 성공 모달이 열리고 닫기 버튼으로 닫힌다. |
| 라이브러리 동작 | 메인의 블렌드 컬렉션에서 이전·다음 버튼을 누르면 카드가 실제로 이동한다. |

# 문항 답변

## 문항 1. JavaScript 다크모드 토글 흐름

다크모드 버튼을 누르면 **클릭 이벤트 → 콜백 함수 → `<body>` 클래스 변경 → CSS 변수 교체** 순서로 화면 색이 바뀐다.

### 1단계. 버튼에 클릭 이벤트 연결

[`index.html`](index.html)과 [`contact.html`](contact.html)은 같은 헤더를 쓰고, 헤더 오른쪽에 다크모드 버튼 `<button id="theme-btn" type="button">`이 있다. 두 페이지 모두 `</body>` 바로 앞에서 [`index.js`](index.js)를 불러오기 때문에, 스크립트가 실행될 때는 버튼이 이미 만들어져 있다.

`index.js`는 `document.querySelector('#theme-btn')`으로 버튼을 찾아 `themeBtn`에 담고, `themeBtn.addEventListener('click', function () { … })`로 **클릭 이벤트**를 연결한다. 이벤트 대상은 `#theme-btn` 버튼, 이벤트 종류는 `click`이다.

### 2단계. 콜백 함수 실행

버튼을 누르면 `addEventListener`에 넘겨 둔 익명 함수가 실행된다. 이 함수가 하는 일은 두 가지다.

1. `<body>`의 클래스를 바꾼다. (3단계)
2. 바뀐 상태에 맞춰 버튼 설명 문구를 바꾼다. (5단계)

### 3단계. `<body>`에 `dark-mode` 클래스 추가·제거

함수 안의 `document.body.classList.toggle('dark-mode')`가 클래스를 켜고 끈다. `toggle()`은 `<body>`에 `dark-mode`가 없으면 붙이고 `true`를, 이미 있으면 떼고 `false`를 돌려준다. 이 값을 `isDark`에 저장해 두고 5단계에서 쓴다.

### 4단계. CSS가 `dark-mode` 클래스를 보고 색을 바꾸는 원리

[`index-style.css`](index-style.css)는 색을 직접 쓰지 않고 CSS 변수로 관리한다.

```css
:root      { --background: var(--white); --ink: var(--accent); } /* 기본: 흰 배경, 짙은 녹색 글자 */
.dark-mode { --background: #182620;      --ink: #f1f1e7; }        /* 다크모드 값 */
body       { background: var(--background); color: var(--ink); }
```

- 평소에는 `<body>`가 `<html>`(`:root`)에 정의된 변수 값을 물려받아 흰 배경에 짙은 녹색 글자로 보인다.
- 3단계에서 `<body>`에 `dark-mode`가 붙으면 `.dark-mode` 규칙이 `<body>`에서 두 변수를 새 값으로 덮어쓴다.
- CSS 변수는 자식 요소에게 그대로 상속된다. 그래서 `body`뿐 아니라 `var(--background)`, `var(--ink)`를 쓰는 헤더(`#header`), 브랜드 이야기 글 상자(`.main-story-txt`), 컬렉션 카드(`.main-sellers-content`), 문의 페이지의 모달도 한 번에 어두운 색으로 바뀐다.
- `body`와 `#header`에는 `transition: background-color var(--theme-transition)`(0.5초)이 있어 색이 부드럽게 넘어간다.
- 아이콘도 같은 클래스로 바뀐다. 평소에는 `#theme-btn .theme-sun`이 해 아이콘을 숨기고, 다크모드에서는 `.dark-mode #theme-btn .theme-moon`이 달 아이콘을 숨기고 `.dark-mode #theme-btn .theme-sun`이 해 아이콘을 보여 준다.

버튼을 다시 누르면 클래스가 빠지면서 `:root`의 원래 값이 다시 적용되고, 흰 배경과 달 아이콘으로 돌아온다.

### 5단계. 버튼 설명 문구 갱신

마지막으로 `setButtonLabel(themeBtn, isDark ? '다크 모드 끄기' : '다크 모드 켜기')`를 호출한다. `setButtonLabel()`은 버튼 `id`와 연결된 `<label for="theme-btn">`을 찾아 글자를 바꾼다. 이 label은 화면에는 보이지 않고(`.sr-only`) 스크린 리더가 읽는 문구라서, 지금 누르면 어떤 상태가 되는지 알려 준다.

`index.js`의 실제 코드

```js
function setButtonLabel(button, text) {
    document.querySelector('label[for="' + button.id + '"]').textContent = text;
}

const themeBtn = document.querySelector('#theme-btn');

themeBtn.addEventListener('click', function () {
    const isDark = document.body.classList.toggle('dark-mode');
    setButtonLabel(themeBtn, isDark ? '다크 모드 끄기' : '다크 모드 켜기');
});
```

## 문항 2. HTML과 CSS로 만든 반응형 문의 폼

반응형 영역으로 문의 페이지의 폼 영역 `.contact-section`을 골랐다.

### HTML 구조

[`contact.html`](contact.html)의 폼 영역은 아래와 같이 짜여 있다.

```html
<section class="contact-section">
    <h2 id="contact-title" class="contact-title">Contact Us</h2>
    <form method="post" id="contact-us-page" class="contact-form">
        <div class="float__wrapper">
            <label for="name">Name</label>
            <p id="name-error" class="field-error">이름을 입력해 주세요.</p>
            <input type="text" id="name" name="contact[full-name]">
        </div>
        <!-- email(input), message(textarea)도 같은 구조 -->
        <button type="button" class="btn btn-send">Send</button>
    </form>
</section>
```

입력 항목 하나는 `.float__wrapper` 하나로 묶었고, 그 안에 `label → 에러 문구(p.field-error) → 입력칸` 순서로 넣었다. 그래서 에러 문구는 입력칸 바로 위에 나타난다.

### 미디어쿼리에서 바뀌는 CSS

[`contact-style.css`](contact-style.css)는 위의 소개 문구 영역 `.contact-intro`와 폼 영역 `.contact-section`에 같은 규칙을 준다. 기본으로 `width: 100%`, `margin-inline: auto`를 두어 가운데에 놓고, 화면 너비에 따라 아래 세 속성만 바꾼다. 위아래 패딩(46px / 36px)은 그대로다.

| 화면 너비 | `max-width` | 좌우 패딩 | `font-size` |
| --- | --- | --- | --- |
| 1440px 이상 (기본) | `50%` | `36px` | `15px` |
| 1439px 이하 `@media screen and (max-width: 1439px)` | `66%` | `28.8px` | `13px` |
| 768px 이하 `@media screen and (max-width: 768px)` | `100%` | `21.6px` | `16px` |

`max-width`의 퍼센트는 부모인 `<main>` 너비를 기준으로 한다.

### 화면 변화

- **PC (1440px 이상):** 폼이 화면 가운데에서 전체 너비의 절반만 차지한다. 입력칸이 너무 길어지지 않아 읽고 입력하기 편하다.
- **태블릿·작은 노트북 (1439px 이하):** 폼 폭이 66%로 넓어지고, 글자는 13px로 조금 작아진다. 좁아진 화면에서도 폼이 너무 홀쭉해지지 않는다.
- **모바일 (768px 이하):** 폼이 화면 전체 폭을 쓰고 양옆에 21.6px만 여백을 둔다. 글자는 다시 16px로 커지고, 입력칸 글자도 `input, textarea { font-size: 16px; }`로 16px이 된다. 그래서 iOS에서 입력칸을 눌렀을 때 화면이 자동으로 확대되지 않는다.

입력칸은 어느 화면에서나 `width: 100%`라서 폼 안쪽 너비를 꽉 채운다.
