import '@testing-library/jest-dom'

// Ensure next/dynamic is mocked to avoid async loadable updates during tests
jest.mock('next/dynamic', () => require('./jest.mocks.cjs')['next/dynamic'])
