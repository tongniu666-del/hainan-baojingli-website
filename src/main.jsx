
import React from 'react'
import ReactDOM from 'react-dom/client'
import './style.css'

function App(){
  return (
    <div>
      <section className="hero">
        <div className="overlay">
          <h1>海南宝晶利科技有限公司</h1>
          <h2>Bridging Global Trade</h2>
          <p>国际大宗商品贸易 × 日本高端调味品品牌授权</p>
        </div>
      </section>

      <section className="section">
        <h3>主营业务</h3>
        <div className="grid">
          <div className="card">
            <h4>大宗化工贸易</h4>
            <p>乙二醇（MEG）</p>
            <p>精对苯二甲酸（PTA）</p>
            <p>国际供应链合作</p>
          </div>

          <div className="card">
            <h4>日本调味品品牌授权</h4>
            <p>ニビシ醤油株式会社</p>
            <p>金芳酱油酿造元</p>
          </div>
        </div>
      </section>

      <section className="section dark">
        <h3>董事长致辞</h3>
        <p className="msg">
          “贸易，不仅是商品的流通，更是文化、信任与价值的传递。”
        </p>
        <p className="sign">董事长 赵力宾</p>
      </section>
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />)
