import type { PropsWithChildren } from 'react'
import './Container.css'

type ContainerProps = PropsWithChildren & {
}
export function Container(props: ContainerProps) {
  return (
    <div className='Container'>
      {props.children}
    </div>
  )
}
