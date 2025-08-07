'use client'

import React from 'react'
import { Button, Flex, Heading, Text } from '@chakra-ui/react'
import { useRouter } from 'next/navigation'

const LandingPage: React.FC = () => {
  const router = useRouter()

  return (
    <Flex
      minH="100vh"
      align="center"
      justify="center"
      direction="column"
      textAlign="center"
      px={4}
    >
      <Heading size="2xl" mb={4}>
        Welcome to the Next.js (App Router), Chakra UI (v2), and TypeScript Project Structure
      </Heading>
      <Text fontSize="lg" color="gray.600" mb={8}>
        This is a modern frontend stack starter with clean structure and great DX.
      </Text>
      <Button colorScheme="brand" size="lg" onClick={() => router.push('/home')}>
        Go to Home
      </Button>
    </Flex>
  )
}

export default LandingPage
