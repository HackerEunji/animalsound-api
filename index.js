const express = require('express'); // 익스프레스 패키지 불러오기
const cors = require('cors'); //CORS 패키지 가져옴 
const app = express(); //서버 역할 할 express 서버 생성
const port = 3000; // 서버 요청을 이 포트로 받을래

app.use(cors()); //CORS 기능을 사용하겠다

app.get('/', (req, res) => {
    res.send('Hello World!');
}); // 메인 페이지로 접근하면 response로 Hello World!를 보여줄래

app.get('/sound/:name', (req, res) => {
    const {name} = req.params; //요청의 파라미터 값을 name 변수로 받을 수 있도록 지정

    if(name == "dog"){ //받아온 파라미터값에 의해 name이 dog이면
        res.json({'sound': '멍멍'}); //멍멍 json 보여줌
    } else if (name == "cat") { //받아온 파라미터값에 의해 name이 cat이면
        res.json({'sound': '야옹'}); //야옹 json 보여줌
    } else if (name == "pig") { //받아온 파라미터값에 의해 name이 pig이면
        res.json({'sound': '꿀꿀'}); //꿀꿀 json 보여줌
    } else { //나머지
        res.json({'sound':'알 수 없음'}); //몰라
    };
});

app.listen(port, () => { // 서버 실행이 되고 있음
    console.log(`Example app listening on port ${port}`);
})