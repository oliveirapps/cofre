import { Container } from '../../component/container/Container'
import { Header } from '../../component/app/Header'
import { Footer } from '../../component/app/Footer'
import './Privacy.css'

export function Privacy() {
  return <>
    <Header />
    <main>
      <Container>
        <h1>Políticas de Privacidade e Termos de Uso</h1>
        <section>
          <h2 id="data_collection"><a href="#data_collection">Coleta de dados</a></h2>
          <p>
            Este aplicativo não coleta dados do dispositivo ou sistema operacional no qual foi instalado.
          </p>
          <p>
            Para usar este aplicativo será solicitado ao usuário escolher um método de autenticação que
            consiste em um <abbr title="Personal Identification Number">PIN</abbr> e opcionalmente
            reconhecimento biométrico (biometria).
          </p>
          <p>
            Na área protegida deste aplicativo é possível adicionar segredos tais
            como: Login e senha de sites e aplicativos, senhas de Wi-Fi ou quaisquer dados que o usuário
            considere confidencial.
          </p>
        </section>
        <section>
          <h2 id="use_and_data_sharing"><a href="#use_and_data_sharing">Uso e compartilhamento de dados</a></h2>
          <p>
            Este aplicativo não compartilha dados com outros aplicativos ou sistemas de terceiros.
          </p>
          <p>
            Todos os dados gerados por este aplicativo permanecem no dispositivo no qual ele está instalado.
            No caso de perda ou roubo do dispositivo não será possível recuperar os dados gerados,
            sendo assim é recomendado fazer backups de forma periódica.
          </p>
        </section>
        <section>
          <h2 id="cryptography"><a href="#cryptography">Criptografia</a></h2>
          <p>
            Todos os dados gerados por este aplicativo são criptografados antes de serem salvos no
            dispositivo do usuário.
          </p>
          <p>
            Este aplicativo segue padrões modernos de criptografia e boas práticas de anonimização de dados tais como:
          </p>
          <ul>
            <li>- <a href="https://en.wikipedia.org/wiki/Authenticated_encryption" rel='nofollow'>Authenticated encryption</a></li>
            <li>- <a href="https://en.wikipedia.org/wiki/Argon2" rel='nofollow'>Argon2</a></li>
            <li>- <a href="https://github.com/BLAKE3-team/BLAKE3-specs/blob/master/blake3.pdf" rel='nofollow'>Blake3</a></li>
          </ul>
        </section>
        <section>
          <h2 id="data_exclusion"><a href="#data_exclusion">Exclusão de dados</a></h2>
          <p>
            Caso seja da vontade do usuário, é possível excluir todos os dados gerados por este aplicativo,
            a exclusão é um processo irreversível. É recomendado fazer backup dos dados antes de
            excluí-los da aplicação.
          </p>
        </section>
        <section>
          <h2 id="backup"><a href="#backup">Backup de dados</a></h2>
          <p>
            Este aplicativo possui ferramentas de backup e restauração a fim de permitir que o usuário guarde
            uma cópia criptografada dos dados.
          </p>
          <p>
            O arquivo de backup é criptografado e só pode ser compreendido por esta aplicação.
          </p>
          <p>
            Este aplicativo não faz backup de forma automática, sendo assim, cabe ao usuário decidir o momento
            adequado para fazê-lo.
          </p>
        </section>
        <section>
          <h2 id="warranty"><a href="#warranty">Garantias</a></h2>
          <p>
            Este aplicativo não oferece garantias que não estejam explicitamente descritas nesta política
            de privacidade.
          </p>
        </section>
        <section>
          <h2 id="policy_updates"><a href="#policy_updates">Atualização da Política de Privacidade</a></h2>
          <p>
            Reservamos o direito de modificar esta Política de Privacidade a qualquer momento.
            O usuário será notificado sobre a mudança na descrição da atualização do aplicativo.
          </p>
        </section>
        <section>
          <h2 id="agreement"><a href="#agreement">Consentimento</a></h2>
          <p>
            Ao utilizar este aplicativo, o usuário está consentindo com a presente Política de Privacidade.
          </p>
        </section>
      </Container>
    </main>
    <Footer />
  </>
}