import { Container } from '../../component/container/Container'
import { Header } from '../../component/app/Header'
import { Footer } from '../../component/app/Footer'
import { t } from '../../lib/translation'
import './Privacy.css'

export function Privacy() {
  return <>
    <Header />
    <main>
      <Container>
        <h1>{t('privacy_policy')} {t('and')} {t('terms_of_use')}</h1>
        <section>
          <h2 id="data_collection"><a href="#data_collection">{t('data_collection')}</a></h2>
          <p>{t('data_collection_0')}</p>
          <p>
            {t('data_collection_1')} {t('data_collection_2')}
          </p>
          <p>{t('data_collection_3')}</p>
        </section>
        <section>
          <h2 id="use_and_data_sharing"><a href="#use_and_data_sharing">{t('data_use_and_sharing')}</a></h2>
          <p>{t('data_use_and_sharing_0')}</p>
          <p>{t('data_use_and_sharing_1')}</p>
        </section>
        <section>
          <h2 id="cryptography"><a href="#cryptography">{t('cryptography')}</a></h2>
          <p>{t('cryptography_0')}</p>
          <p>{t('cryptography_1')}</p>
          <ul>
            <li>- <a href="https://en.wikipedia.org/wiki/Authenticated_encryption" target="_blank" rel="noreferrer noopener">Authenticated encryption</a></li>
            <li>- <a href="https://en.wikipedia.org/wiki/Argon2" target="_blank" rel="noreferrer noopener">Argon2</a></li>
            <li>- <a href="https://github.com/BLAKE3-team/BLAKE3-specs/blob/master/blake3.pdf" target="_blank" rel="noreferrer noopener">Blake3</a></li>
          </ul>
        </section>
        <section>
          <h2 id="data_exclusion"><a href="#data_exclusion">{t('data_exclusion')}</a></h2>
          <p>{t('data_exclusion_0')}</p>
        </section>
        <section>
          <h2 id="backup"><a href="#backup">{t('data_backup')}</a></h2>
          <p>{t('data_backup_0')}</p>
          <p>{t('data_backup_1')}</p>
          <p>{t('data_backup_2')}</p>
        </section>
        <section>
          <h2 id="warranty"><a href="#warranty">{t('warranties')}</a></h2>
          <p>{t('warranties_0')}</p>
        </section>
        <section>
          <h2 id="policy_updates"><a href="#policy_updates">{t('policy_updates')}</a></h2>
          <p>{t('policy_updates_0')}</p>
        </section>
        <section>
          <h2 id="agreement"><a href="#agreement">{t('consent')}</a></h2>
          <p>{t('consent_0')}</p>
        </section>
      </Container>
    </main>
    <Footer />
  </>
}