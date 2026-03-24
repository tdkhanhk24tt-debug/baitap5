import './App.css';
function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Họ và tên: Trần Đình Khánh</h1>
        <p>
            Mình là sinh viên yêu thích lập trình web, đang học HTML, CSS,
            JavaScript và React. Mong muốn trở thành 1 lập trình viên giỏi trong tương lai.
          </p>
          <div className="container">
            <section>
          <h2>Giới thiệu</h2>
          <p>ngành: Công nghệ thông tin</p>
          <p>Quê quán: Quảng Ngãi</p>
          <p>Năm sinh: 2006</p>
          <p>Lớp: K24TT</p>
          <a href="https://kontum.udn.vn/">Trường: Phân hiệu Đại học Đà Nẵng tại Kon Tum</a>
          <p>Sở thích</p>
          <ul>
            <li>1. Nghe nhạc</li>
            <li>2. Chơi game</li>
            <li>3. Bóng đá</li>
          </ul>
        </section>
          <section>
            <h2>Kỹ năng</h2>
            <ul>
              <li>HTML, CSS cơ bản</li>
              <li>JavaScript</li>
              <li>React (đang học)</li>
              <li>SQL cơ bản</li>
            </ul>
          </section>
        
        <section>
          <h2>Mục tiêu</h2>
          <p>
            Trong thời gian tới, mục tiêu của mình là học tốt lập trình và có thêm kinh nghiệm thực tế 
          </p>
        </section>
        <section>
          <h2>Liên hệ</h2>
          <p>Email: tdkhanh.k24tt@kontum.udn.vn</p>
          <p>Số điện thoại: 0344559541</p>
        </section>
        </div>
      </header>
    </div>
  );
}

export default App;
