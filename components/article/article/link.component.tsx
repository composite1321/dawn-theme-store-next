import React from 'react'
import Link from 'next/link'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

interface LinkProps{
    href:string;
    content:string;
    className:string;
    icon?:any;
}
const ArticleLink:React.FC<LinkProps> = ({href,content,className,icon}) => {
  return (
    <Link className={`flex gap-3 items-center ${className}`} href={href}>
      {icon && <FontAwesomeIcon icon={icon} />}
      {content}
    </Link>
  )
}

export default ArticleLink
