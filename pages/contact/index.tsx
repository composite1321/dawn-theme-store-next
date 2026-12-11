import { ContactComponents } from '@/components/contact'
import { GlobalComponents } from '@/components/global'
import React from 'react'

const Page = () => {
  return (
    <GlobalComponents.Layout>
      <ContactComponents.Info 
        content={[
            `Monday – Friday: 10:00am – 7:30pm`,
            `Saturday: 10:00am – 6:00pm`,
            `Sunday: 11:00am – 6:00pm`
        ]}
      />
      <ContactComponents.Form />
    </GlobalComponents.Layout>
  )
}

export default Page
