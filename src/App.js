import { useState, useEffect } from "react";
import "./App.css";

function Card(props) { // Card가 받은 값들이 담긴 상자에요
  const [likes, setLikes] = useState(0);
  return (
    <div className="card">
      <h2>{props.name}</h2>
      {/* 상자에서 name을 꺼내요 */}
      <p>대표 메뉴: {props.menu}</p>
      <p>한줄평: {props.review}</p>
      <p>Location: {props.location}</p>
      <button onClick={() => setLikes(likes + 1)}>
        좋아요 {likes}</button>
      <button onClick={() =>
        setLikes(likes - 1)}
        disabled={likes === 0}>
        취소
      </button>
      <button onClick={props.onDelete}>삭제</button>
    </div>
  );
} // 사용자가 직접 만든 부품은 첫 글자를 대문자로 써야한다. 

const initialFoods = [
  { id: 1, name: "꼼병장", menu: "양념꼼장어", review: "소주에서 불맛이 난다", location: "신방화역 9번 출구" },
  { id: 2, name: "최고집밥", menu: "순두부찌개", review: "부드럽고 담백함", location: "공항시장역 골목" },
  { id: 3, name: "칸스브리또", menu: "보일링시푸드", review: "멕시코에서 먹는 느낌", location: "방화중학교 인근" }
];
function App() { // App 이라는 화면 부품(컴포넌트)를 만들어요
  const [name, setName] = useState("");
  const [menu, setMenu] = useState("");
  const [review, setReview] = useState("");
  const [location, setLocation] = useState("");
const [foods, setFoods] = useState(() => {
  const saved = localStorage.getItem("foods");
  if (saved) {
    return JSON.parse(saved);
  }
  return initialFoods;
});

  useEffect(() => {
  document.title = "맛집 " + foods.length + "곳";
}, [foods]);
useEffect(() => {
  localStorage.setItem("foods", JSON.stringify(foods));
}, [foods]);

 const addFood = () => {
  setFoods([...foods, { id: Date.now(), name: name, menu: menu, review: review, location: location }]);
  setName("");
  setMenu("");
  setReview("");
  setLocation("");
};
  const deleteFood = (id) => {
    setFoods(foods.filter((food) => food.id !== id));
  };

  return ( // 이 안에 적힌 것이 화면에 나와요 
    <div className="app">
      <h1>나의 맛집 목록</h1>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="가게 이름"
      />
      <input
        value={menu}
        onChange={(e) => setMenu(e.target.value)}
        placeholder="대표 메뉴"
      />
      <input
        value={review}
        onChange={(e) =>
          setReview(e.target.value)}
        placeholder="한줄평"
      />
       <input
        value={location}
        onChange={(e) =>
          setLocation(e.target.value)}
        placeholder="장소"
      />
      <p>입력 중: {name} / {menu}</p>
      <button onClick={addFood}>추가</button>
      {foods.map((food) => (
        <Card key={food.id} name={food.name} menu={food.menu} review={food.review} location={food.location} onDelete={() => deleteFood(food.id)} />
      ))}
    </div>
  );
}
export default App; // 다른 파일에서 이 부품을 쓸 수 있게 내보낸다 