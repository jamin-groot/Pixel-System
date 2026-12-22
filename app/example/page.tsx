import type { Metadata } from 'next'
import { Visits } from '@/components/site/visits'
import { Dashboard } from './dashboard'

export const metadata: Metadata = { title: 'Example app' }
export default function Example() { return <><Dashboard /><Visits /></> }
