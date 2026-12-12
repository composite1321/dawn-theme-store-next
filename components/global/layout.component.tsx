import React from 'react'
import Nav from './nav.component'
import Footer from './footer/footer.component'
import SEO from './seo.component'


interface LayoutProps{ 
  children:React.ReactNode 
  jwt:string;
}

const Layout:React.FC<LayoutProps> = ({children,jwt}) => {
  return (
    <div className='page'>
      <SEO />
      <Nav jwt={jwt} />
      {children}
      <Footer />
    </div>
  )
}

export default Layout
