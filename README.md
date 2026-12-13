# Node.js · Express 실습

[01 HTTP 서버](1.%EA%B8%B0%EC%B4%88/) → [02 GET](2.get/) → [03 POST](3.post/) → [04 Express](4.express/) → [05 MySQL](5.DB/) 순서로 요청을 받는 방식과 데이터를 저장하는 방식을 연습했습니다. [MX_Test](MX_Test/)에는 수업 종합 실습이 있습니다.

마지막 실습의 [회원 라우터](5.DB/routes/userRouter.js)에는 가입·로그인·정보 변경·탈퇴 요청이 모여 있습니다. 폼에서 받은 값이 Express 라우터를 거쳐 MySQL로 전달되는 흐름을 볼 수 있습니다.

### DB 실습 실행

`5.DB`에서 의존성을 설치한 뒤, 회원 라우터가 사용하는 테이블을 로컬 MySQL에 준비합니다. 환경 변수 `DB_USER`, `DB_NAME`, `DB_PASSWORD`, `SESSION_SECRET`은 실행할 터미널에 설정합니다. DB 호스트와 포트의 기본값은 `localhost`, `3306`입니다.

```sh
cd 5.DB
npm ci
node app.js
```

앱 주소는 `http://localhost:3000`입니다.
