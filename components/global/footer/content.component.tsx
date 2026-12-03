import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react'

interface ILink{
    link:string;
    path:string;
}

interface ContentProps{
    logo:string;
    quickLinks:ILink[];
    infoLinks:ILink[];
    socialIconsPaths:string[];
}
const Content:React.FC<ContentProps> = ({logo,quickLinks,infoLinks,socialIconsPaths}) => {
  return (
    <div className='footer-content'>
        <div className='footer-content-row xl:my-8 flex justify-between items-start'>
          <div className="footer-content-column w-1/4">
            <h3 className="css-text-desktop-h2 font-bold">Quick Links</h3>
            {quickLinks && quickLinks.map((l:ILink) => <Link className='block my-2 hover:underline' key={l.link} href={l.path}>{l.link}</Link>)}
          </div>
          <div className="footer-content-column w-1/4">
            <h3 className="css-text-desktop-h2 font-bold">Info</h3>
            {infoLinks && infoLinks.map((l:ILink) => <Link className='block my-2 hover:underline' key={l.link} href={l.path}>{l.link}</Link>)}
          </div>
          <div className="footer-content-column w-2/4 xl:pr-12">
            <Image className='block ml-auto' src={logo} alt='logo' width={200} height={100} />
          </div>
        </div>
        <div className="footer-content-row xl:my-8 flex justify-between items-center">
          <div className="footer-content-column w-1/4">
            <form action="">
                <label htmlFor="email">Subscribe to our emails</label>
                <div className="footer-content-input mt-2 border-1 border-neutral-300 p-2 flex justify-between items-center">
                    <input type="email" className='w-[100%] bg-transparent border-0' placeholder='Enter your email'/>
                    <FontAwesomeIcon icon={faArrowRight} />
                </div>
            </form>
          </div>
          <div className="footer-content-column w-2/4 xl:pr-12 justify-end flex gap-5 items-center">
            {socialIconsPaths && socialIconsPaths.map((p:string) => <Image className='w-4 h-4'  key={p} src={p} alt='icon' width={20} height={20} />)}
          </div>
        </div>
    </div>
  )
}

export default Content
