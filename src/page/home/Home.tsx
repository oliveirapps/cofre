import { Header } from '../../component/app/Header'
import { Footer } from '../../component/app/Footer'
import { Container } from '../../component/container/Container'
import { t } from '../../lib/translation'
import './Home.css'

export function Home() {
  return <>
    <Header />
    <main className='Home'>
      <Container>
        <h1>{t('welcome_to_cofre')}</h1>
        <p className='mb-1'>{t('welcome_to_cofre_desc')}</p>
        <img className='banner' src='/cofre/assets/banner1.png' alt='banner 1' sizes='1280x720' max-height={720} />
        <img className='banner' src='/cofre/assets/banner2.png' alt='banner 2' sizes='1280x720' max-height={720} />
      </Container>
    </main>
    <Footer />
  </>
}