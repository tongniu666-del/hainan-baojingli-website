import React from 'react'
import ReactDOM from 'react-dom/client'
import './style.css'

function App() {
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
        <h3>日本品牌授权</h3>
        <div className="grid">
          <div className="card">
            <h4>ニビシ醤油株式会社</h4>
            <p>1919年创立于日本九州福冈，日本百年酱油企业之一。</p>
          </div>

          <div className="card">
            <h4>金芳酱油酿造元</h4>
            <p>采用两年天然熟成工艺，符合JAS与HACCP标准。</p>
          </div>
        </div>
      </section>
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />)
