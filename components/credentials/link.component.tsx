import Link from 'next/link';
import React from 'react'

interface CredentialsLinkProps{
    href:string;
    content:string;
}
const CredentialsLink:React.FC<CredentialsLinkProps> = ({href,content}) => {
  return (
    <Link className='block my-4 w-fit mx-auto underline' href={href}>
      {content}
    </Link>
  )
}

export default CredentialsLink
