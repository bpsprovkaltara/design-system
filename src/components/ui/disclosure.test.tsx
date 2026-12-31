import { beforeAll, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './accordion'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from './drawer'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs'

describe('Accordion', () => {
  it('opens one section at a time', async () => {
    const user = userEvent.setup()
    render(
      <Accordion type="single" collapsible>
        <AccordionItem value="a">
          <AccordionTrigger>Syarat</AccordionTrigger>
          <AccordionContent>Isi syarat</AccordionContent>
        </AccordionItem>
        <AccordionItem value="b">
          <AccordionTrigger>Jadwal</AccordionTrigger>
          <AccordionContent>Isi jadwal</AccordionContent>
        </AccordionItem>
      </Accordion>
    )
    await user.click(screen.getByRole('button', { name: 'Syarat' }))
    expect(screen.getByText('Isi syarat')).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Jadwal' }))
    expect(screen.getByText('Isi jadwal')).toBeVisible()
    expect(screen.queryByText('Isi syarat')).toBeNull()
    expect(screen.getByRole('button', { name: 'Syarat' })).toHaveAttribute('aria-expanded', 'false')
  })
})

describe('Tabs', () => {
  it('switches the panel with the arrow keys', async () => {
    const user = userEvent.setup()
    render(
      <Tabs defaultValue="profil">
        <TabsList aria-label="Data pegawai">
          <TabsTrigger value="profil">Profil</TabsTrigger>
          <TabsTrigger value="riwayat">Riwayat</TabsTrigger>
        </TabsList>
        <TabsContent value="profil">Isi profil</TabsContent>
        <TabsContent value="riwayat">Isi riwayat</TabsContent>
      </Tabs>
    )
    await user.click(screen.getByRole('tab', { name: 'Profil' }))
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'Riwayat' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel', { name: 'Riwayat' })).toHaveTextContent('Isi riwayat')
    expect(screen.queryByText('Isi profil')).toBeNull()
  })
})

describe('Drawer', () => {
  // vaul membaca matchMedia; jsdom tidak menyediakannya.
  beforeAll(() => {
    vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener: () => {} }))
  })

  it('is named by its title and closes with its button', async () => {
    const user = userEvent.setup()
    render(
      <Drawer>
        <DrawerTrigger>Buka filter</DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Filter</DrawerTitle>
            <DrawerDescription>Persempit daftar pegawai</DrawerDescription>
          </DrawerHeader>
          <DrawerFooter>
            <DrawerClose>Selesai</DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    )
    await user.click(screen.getByRole('button', { name: 'Buka filter' }))
    const drawer = await screen.findByRole('dialog', { name: 'Filter' })
    expect(drawer).toHaveAccessibleDescription('Persempit daftar pegawai')
    await user.click(screen.getByRole('button', { name: 'Selesai' }))
    expect(drawer).toHaveAttribute('data-state', 'closed')
  })
})
