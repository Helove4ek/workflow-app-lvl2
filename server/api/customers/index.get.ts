import { customers } from '../../data/db'

export default defineEventHandler(() => {
  return customers
})