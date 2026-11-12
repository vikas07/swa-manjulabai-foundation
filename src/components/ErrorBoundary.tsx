import { Box, Heading, Text } from '@chakra-ui/react'
import { Component, type ErrorInfo, type ReactNode } from 'react'
import { GoldButton, OutlineDarkButton } from './ui/buttons'

type Props = {
  children: ReactNode
  /** Softer fallback for a single page vs whole app */
  compact?: boolean
}

type State = {
  hasError: boolean
  message: string
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: '' }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error.message || 'Something went wrong',
    }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('UI error boundary caught:', error, info.componentStack)
  }

  private reset = () => {
    this.setState({ hasError: false, message: '' })
  }

  render() {
    if (!this.state.hasError) return this.props.children

    if (this.props.compact) {
      return (
        <Box py={16} px={4} textAlign="center">
          <Heading as="h2" fontSize="xl" mb={2}>
            This section couldn’t load
          </Heading>
          <Text color="ink.700" mb={6} maxW="28rem" mx="auto">
            {this.state.message}
          </Text>
          <GoldButton type="button" onClick={this.reset}>
            Try again
          </GoldButton>
        </Box>
      )
    }

    return (
      <Box minH="60dvh" display="flex" alignItems="center" justifyContent="center" px={4} py={16}>
        <Box textAlign="center" maxW="28rem">
          <Heading as="h1" fontSize={{ base: '2xl', md: '3xl' }} mb={3}>
            Something went wrong
          </Heading>
          <Text color="ink.700" mb={8}>
            Please refresh the page or go back home. If this keeps happening, contact us.
          </Text>
          <Box display="flex" gap={3} justifyContent="center" flexWrap="wrap">
            <GoldButton type="button" onClick={() => window.location.assign('/')}>
              Go home
            </GoldButton>
            <OutlineDarkButton type="button" onClick={() => window.location.reload()}>
              Refresh
            </OutlineDarkButton>
          </Box>
        </Box>
      </Box>
    )
  }
}
