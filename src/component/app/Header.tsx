import type { PropsWithChildren } from 'react'
import { Link } from 'react-router'
import { Container } from '../container/Container'
import { IconLogotype } from '../icon/Icon'
import './Header.css'

type HeaderProps = PropsWithChildren
export function Header(props: HeaderProps) {
  return <>
    <header className='Header'>
      <Container>
        <Link className='homeLink' to="/cofre/home">
          <IconLogotype />
        </Link >
        {props.children}
      </Container>
    </header>
  </>
}
