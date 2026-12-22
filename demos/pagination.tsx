'use client'
import { useState } from 'react'
import { Pagination } from '@/components/pixel'

export default function Demo() {
  const [page, setPage] = useState(3)
  return <Pagination label="Pages of orders" page={page} pages={24} onPageChange={setPage} />
}
