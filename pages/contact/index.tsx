import { ContactComponents } from '@/components/contact'
import { GlobalComponents } from '@/components/global'
import React from 'react'
import * as Interfaces from '@/controller/interfaces'
const Page:React.FC<Interfaces.IPageProps> = ({jwt}) => {
  return (
    <GlobalComponents.Layout jwt={jwt}>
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
