import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { expect, test, vi } from 'vitest'
import App from '../App'

const categories = ['花香', '木質', '柑橘']
const products = Array.from({ length: 30 }, (_, index) => ({
  id: `p${index}`,
  title: `香水 ${index}`,
  category: categories[index % 3],
  unit: '瓶',
  price: 100 + index,
  origin_price: 200,
  image: '',
  is_enabled: index === 2 ? 0 : 1,
}))

const open = (path, response = { success: true, products }) => {
  vi.stubGlobal('fetch', vi.fn(async () => ({ status: 200, json: async () => response })))
  render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>)
  return userEvent.setup()
}

const cardTitles = () => screen.getAllByRole('heading', { level: 2 }).map((node) => node.textContent)

test('choosing a category from a later page starts at its first page', async () => {
  const user = open('/product')
  await user.click(await screen.findByRole('button', { name: '3' }))
  expect(cardTitles()).toHaveLength(6)
  await user.click(screen.getByRole('button', { name: '木質' }))
  expect(cardTitles()).toHaveLength(10)
  expect(cardTitles()[0]).toBe('香水 1')
})

test('saved products appear in the wishlist and can be removed', async () => {
  const user = open('/product')
  await user.click(await screen.findByRole('button', { name: '收藏 香水 1' }))
  expect(JSON.parse(localStorage.getItem('wishlist'))).toEqual(['p1'])

  await user.click(screen.getByRole('link', { name: 'Wishlist' }))
  await user.click(await screen.findByRole('button', { name: '收藏 香水 1' }))
  expect(screen.getByText('目前沒有收藏的商品')).toBeInTheDocument()
})

test('the cart counts products, adds up the total, and removes at zero', async () => {
  const user = open('/product')
  expect(screen.getByRole('link', { name: 'Cart (0)' })).toBeInTheDocument()

  const add = await screen.findByRole('button', { name: '把 香水 0 加入購物車' })
  await user.click(add)
  await user.click(add)
  await user.click(screen.getByRole('button', { name: '把 香水 1 加入購物車' }))

  await user.click(screen.getByRole('link', { name: 'Cart (3)' }))
  expect(await screen.findByText('$301')).toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: '移除 香水 0' }))
  await user.click(screen.getByRole('button', { name: '減少 香水 1' }))
  expect(screen.getByText('購物車是空的')).toBeInTheDocument()
})

test('unavailable products cannot be added', async () => {
  open('/product')
  expect(await screen.findByRole('button', { name: '把 香水 2 加入購物車' })).toBeDisabled()
})

test('a failed product request shows an error', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  open('/product', { success: false, message: 'down' })
  expect(await screen.findByRole('alert')).toHaveTextContent('商品載入失敗')
})

test('broken saved data does not crash the app', async () => {
  localStorage.setItem('wishlist', '{oops')
  open('/wishlist')
  expect(await screen.findByText('目前沒有收藏的商品')).toBeInTheDocument()
})

test('Shop now goes to the products', async () => {
  const user = open('/')
  await user.click(screen.getByRole('link', { name: 'Shop now' }))
  expect(await screen.findByRole('group', { name: '商品分類' })).toBeInTheDocument()
})

test('unknown addresses show a message and a way back', () => {
  open('/nope')
  expect(screen.getByRole('heading', { name: '找不到頁面' })).toBeInTheDocument()
  expect(within(screen.getByRole('main')).getByRole('link', { name: '看看商品' })).toHaveAttribute('href', '/product')
})
