import { Header } from '../../component/app/Header'
import { Footer } from '../../component/app/Footer'
import { Container } from '../../component/container/Container'
import './Home.css'

export function Home() {
  return <>
    <Header />
    <main className='Home'>
      <Container>
        <h1>Bem vindo ao Cofre</h1>
        <p className='mb-1'>Cofre é um aplicativo para android onde você pode guardar senhas de aplicativos e sites de forma segura e descomplicada.</p>
        <img className='banner' src='/cofre/banner1.png' alt='banner 1' sizes='1280x720' />
        <img className='banner' src='/cofre/banner2.png' alt='banner 2' sizes='1280x720' />
      </Container>
    </main>
    <Footer />
  </>
}