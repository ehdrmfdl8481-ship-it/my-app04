function Book(props) {
  return(
    <div>
      <h2>이 책의 제목은 {props.title}입니다</h2>
      <p>이 책의 저자는 {props.author}님입니다</p>
      <p>이 책은 {props.price}원 입니다</p>
    </div>
  );
}

function GreetingCard({ name, message}) {
  return (
    <div>
      <h3>{name}님께</h3>
      <p>{message}</p>
    </div>
  );
}

function Button({ text, color }) {
   return (
   <button style={{ backgroundColor: color, color: "white" }}>
     {text}
   </button>
   );
}

function VideoCard({ title, channel, views}) {
  return (
    <div>
      <h3>{title}</h3>
      <p>{channel}</p>
      <p>조회수 : {views}</p>
    </div>
  );
}

function VideoList ({ videos }) {
  return (
    <div>
      {videos.map((video, index) => (
        <VideoCard
          key={index}
          title={video.title}
          channel={video.channel}
          views={video.views}
        />
      ))}
    </div>
  )
}

function App() {
  const videos = [
    {
        title: "리액트 기초 강의",
        channel: "코딩강의",
        views: "10만"
      },
      {
        title: "리액트 기초 강의",
        channel: "코딩강의",
        views: "10만"
      },
      {
        title: "리액트 기초 강의",
        channel: "코딩강의",
        views: "10만"
      }
  ]

  return (
    <div>
      <hr />
      <Book title="1" author="11" price={111} />
      <Book title="2" author="22" price={222} />
      <Book title="3" author="33" price={333} />
      <Book title="4" author="44" price={444} />
      <hr />
      <GreetingCard name="민지" message="생일 축하"/>
      <GreetingCard name="철수" message="시험 화이팅"/>
      <GreetingCard name="영희" message="오늘도 좋은 하루"/>
      <hr />
      <Button text="로그인" color="blue" />
      <Button text="회원가입" color="green" />
      <Button text="삭제" color="red" />
      <hr />
      <h1> 추천영상 </h1>
      <VideoList videos={videos} />

    </div>
  );
}

export default App;