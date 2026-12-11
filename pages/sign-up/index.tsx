import { CredetialsComponents } from '@/components/credentials'
import { GlobalComponents } from '@/components/global'
import React from 'react'

const Page = () => {
  return (
    <GlobalComponents.Layout>
      <CredetialsComponents.Wrapper>
        <CredetialsComponents.CredentialsImage img="/assets/sign-up.svg" />
        <CredetialsComponents.CredentialsLink href="/login" content="Sign In" />
        <CredetialsComponents.FormSignUp />
      </CredetialsComponents.Wrapper>
    </GlobalComponents.Layout>
  )
}

export default Page
