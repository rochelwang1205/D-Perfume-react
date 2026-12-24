import { Link } from 'react-router-dom'

const MessagePage = ({ title, text }) => (
  <main className="container py-5 text-center">
    <h1>{title}</h1>
    <p>{text}</p>
    <Link to="/product" className="btn btn-outline-dark rounded-pill px-4">看看商品</Link>
  </main>
)

export default MessagePage
