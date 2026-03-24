function FruitList({ fruits}) {
  return (
    <ul>
      {fruits.map((fruit, index) => (
        <li key={index}>{fruit}</li>
      ))}
    </ul>
  )
}
function Box({ children }) {
  return <div>{children}</div>
}
function Hello() {
  return <h1> 안녕하세요 react</h1>
}
function User({ name }) {
  return <h2>안녕하세요 {name}님</h2>;
}
function Product({ name, price}) {
  return (
    <div>
      <h3>상품 : {name}</h3>
      <p>가격 : {price}</p>
    </div>
  )
}
function ProfileCard({name, age, job}) {
  return (
    <div>
    <h3> 이름 : {name}</h3>
    <p>나이 : {age}</p>
    <p> 직업 : {job}</p>
    </div>
  )
}
function Button({ text }) {
   return <button>{text}</button>
}
function App(){
  const fruits = ["사과", "바나나", "포도"];
  return (
    <div>
      <h1> 4주차 실습 </h1>
      <hr />
      <h2>실습1</h2>
      <Hello/>
      <h2>실습2</h2>
      <hr />
      <User name="길동1" />
      <User name="길동2" />
      <User name="길동3" />
      <User name="길동4" />
      <User name="길동5" />
      <h2>실습3</h2>
      <Product name="노트북" price={100} />
      <Product name="키보드" price={10} />
      <Product name="마우스" price={5} />
      <hr />
      <ProfileCard name="김민지" age={20} job="학생"/>
      <ProfileCard name="김민지" age={20} job="학생"/>
      <ProfileCard name="김민지" age={20} job="학생"/>
      <hr />
      <h2>실습5</h2>
      <Button text="로그인" />
      <Button text="회원가입" />
      <Button text="삭제" />
      <hr />
      <Box>
      <h1>안녕하세요</h1>
      </Box>
      <hr />
      <h2>실습7</h2>
      <FruitList fruits={fruits} />
    </div>
  );
}

export default App;