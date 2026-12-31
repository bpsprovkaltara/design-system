import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'

import { Alert, AlertDescription, AlertTitle } from './alert'
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from './breadcrumb'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from './table'

describe('Alert', () => {
  it('announces its message and can drop the icon', () => {
    const { rerender } = render(
      <Alert variant="danger">
        <AlertTitle>Gagal menyimpan</AlertTitle>
        <AlertDescription>Coba lagi</AlertDescription>
      </Alert>
    )
    const alert = screen.getByRole('alert')
    expect(alert).toHaveTextContent('Gagal menyimpanCoba lagi')
    expect(alert.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
    rerender(<Alert showIcon={false}>Tanpa ikon</Alert>)
    expect(screen.getByRole('alert').querySelector('svg')).toBeNull()
  })
})

describe('Breadcrumb', () => {
  it('marks the current page and hides separators from assistive tech', () => {
    render(
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <a href="/pegawai" data-router="next">
                Pegawai
              </a>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbEllipsis />
          <BreadcrumbSeparator>/</BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbPage>Detail</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    )
    const link = screen.getByRole('link', { name: 'Pegawai' })
    expect(link).toHaveAttribute('data-router', 'next')
    expect(link).toHaveAttribute('data-slot', 'breadcrumb-link')
    expect(screen.getByText('Detail')).toHaveAttribute('aria-current', 'page')
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
  })
})

describe('Table', () => {
  it('is named by its caption and keeps header, body, and footer semantics', () => {
    render(
      <Table>
        <TableCaption>Rekap pegawai</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Unit</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Umum</TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell>Jumlah</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    )
    expect(screen.getByRole('table', { name: 'Rekap pegawai' })).toBeInTheDocument()
    expect(screen.getByRole('columnheader', { name: 'Unit' })).toBeInTheDocument()
    expect(screen.getAllByRole('rowgroup')).toHaveLength(3)
  })
})
