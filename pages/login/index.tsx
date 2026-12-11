import { CredetialsComponents } from '@/components/credentials'
import React from 'react'

const Page = () => {
  return (
    <CredetialsComponents.Wrapper>
      <CredetialsComponents.CredentialsImage img="/assets/login.svg" />
      <CredetialsComponents.CredentialsLink href="/sign-up" content="Sign Up" />
      <CredetialsComponents.FormLogin />
      <CredetialsComponents.CredentialsLink href="/test" content="Test User" />
    </CredetialsComponents.Wrapper>
  )
}

export default Page
