import React from 'react'
import Content from './content.component'
import Foot from './foot.component'

const Footer = () => {
  return (
    <div className='footer border-t-1 border-neutral-200 lg:px-[80px] lg:pb-[200px]'>
      <Content 
        logo='/assets/main-logo.png'
        quickLinks={[
          {
            link:'Bags',
            path:''
          },
          {
            link:'Shoes',
            path:''
          },
          {
            link:'Lookbook',
            path:''
          }
        ]}
        infoLinks={[
          {
            link:'About Us',
            path:''
          },
          {
            link:'Contact Us',
            path:''
          },
          {
            link:'Shopping Policy',
            path:''
          }
        ]}
        socialIconsPaths={[
          '/assets/twitter-logo.png',
          '/assets/pinterest-logo.png',
          '/assets/instagram-logo.png',
          '/assets/snapchat-logo.png',
          '/assets/yt-logo.png',
          '/assets/v-logo.png'
        ]}
      />
      <Foot
        logos={[
          '/assets/google-pay-logo.png',
          '/assets/visa-logo.png',
          '/assets/mastercard-logo.png',
          '/assets/apple-pay.png'
        ]}
      />
    </div>
  )
}

export default Footer