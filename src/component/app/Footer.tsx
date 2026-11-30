import { Link } from 'react-router'
import { Container } from '../container/Container'
import { t } from '../../lib/translation'
import './Footer.css'

export function Footer() {
  return <>
    <footer className='Footer'>
      <Container>
        <ul>
          <li className='mb-1'>
            <Link to="/cofre/home">{t('home')}</Link>
          </li>
          <li className='mb-1'>
            <Link to="/cofre/privacy">{t('privacy_policies')}</Link>
          </li>
        </ul>
      </Container>
    </footer>
  </>
}
