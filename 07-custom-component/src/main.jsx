import { createRoot } from 'react-dom/client'
import './styles/main.css'
import App from './demo/app'

const root = document.getElementById('root')

if (!root) throw new Error('문서에 #root 요소가 존재하지 않습니다.')

function App() {
  return (
    <section className="app">
      <h1>UserCard 커스텀 컴포넌트</h1>
    </section>
  )
}

createRoot(root).render(<App />)
