import { Box, Spinner, Text } from '@chakra-ui/react'

export function PageLoader() {
  return (
    <Box
      minH="50dvh"
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      gap={4}
      py={16}
      aria-busy="true"
      aria-live="polite"
    >
      <Spinner color="brand.700" size="lg" borderWidth="3px" />
      <Text fontSize="sm" color="ink.700">
        Loading…
      </Text>
    </Box>
  )
}
