import type { Metadata } from 'next'
import { Dashboard } from './dashboard'

export const metadata: Metadata = { title: 'Example app' }
export default function Example() { return <Dashboard /> }
