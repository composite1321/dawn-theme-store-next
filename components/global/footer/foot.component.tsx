import React, { useRef, useState } from 'react'
import gsap from 'gsap';
import Image from 'next/image';
import MenuWrapper from './menu/wrapper.component';
import { MenuComponents } from './menu';

interface FootProps{
    logos:string[];
}

interface IState {
    name:string;
    val?:string;
}

const Foot:React.FC<FootProps> = ({logos}) => {

  const [activeRegion,setActiveRegion] = useState<IState>({name:'CA',val:"CAD"})
  const [activeLanguage,setActiveLanguage] = useState<IState>({name:'English'})

  return (
    <div className='footer-foot flex justify-between items-center'>
      <div className="footer-foot-menus w-1/4 flex gap-5    ">
          <MenuComponents.MenuWrapper 
            active={activeRegion}
            setActive={setActiveRegion} 
            content1={{name:"CA",val:"CAD"}}
            content2={{name:"EU",val:"EU"}}
            content3={{name:"US",val:"USD"}}
          />
          <MenuComponents.MenuWrapper 
            active={activeLanguage}
            setActive={setActiveLanguage} 
            content1={{name:"English"}}
            content2={{name:"France"}}
            content3={{name:"Spanish"}}
          />
      </div>
      <div className="footer-foot-logos w-1/4 xl:pr-12 flex justify-end gap-3">
            {logos && logos.map((l:string) => <Image key={l} src={l} alt='logo' width={40} height={10} />)}
      </div>
    </div>
  )
}

export default Foot
