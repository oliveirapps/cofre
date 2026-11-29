import { Link } from 'react-router'
import { Container } from '../container/Container'
import './Footer.css'

export function Footer() {
  return <>
    <footer className='Footer'>
      <Container>
        <ul>
          <li className='mb-1'>
            <Link to="/cofre/home">Home</Link>
          </li>
          <li className='mb-1'>
            <Link to="/cofre/privacy">Políticas de privacidade</Link>
          </li>
        </ul>
      </Container>
    </footer>
  </>
}
