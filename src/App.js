function Card(props) { // Card가 받은 값들이 담긴 상자에요
  return (
    <div>
      <h2>{props.name}</h2>  
      {/* 상자에서 name을 꺼내요 */}
      <p>대표 메뉴: {props.menu}</p>
      <p>한줄평: {props.review}</p>
    </div>
  );
} // 사용자가 직접 만든 부품은 첫 글자를 대문자로 써야한다. 

function App() { // App 이라는 화면 부품(컴포넌트)를 만들어요
  return ( // 이 안에 적힌 것이 화면에 나와요 
    <div>
      <h1>나의 맛집 목록</h1>
      <Card name = "꼼병장" menu = "양념꼼장어" review = "소주에서 불맛이 난다" />
      <Card name = "최고집밥" menu = "순두부찌개" review = "부드럽고 담백함" />
      <Card name = "칸스브리또" menu = "보일링시푸드" review = "멕시코에서 먹는 느낌" />
    </div>
  );
}
export default App; // 다른 파일에서 이 부품을 쓸 수 있게 내보낸다 