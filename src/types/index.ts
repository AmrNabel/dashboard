export interface User {
  id: string
  email: string
  name: string
  role: 'customer' | 'admin'
}

export interface Category {
  id: string
  name: string
  slug: string
}

export interface Product {
  id: string
  name: string
  description: string | null
  price: number
  image_url: string | null
  category_id: string | null
  is_active: boolean
  created_at: string
  categories?: Category
}

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'

export interface OrderItem {
  id: string
  product_id: string
  quantity: number
  unit_price: number
  products?: Pick<Product, 'id' | 'name' | 'image_url'>
}

export interface Order {
  id: string
  user_id: string
  status: OrderStatus
  total_amount: number
  created_at: string
  profiles?: { name: string }
  order_items?: OrderItem[]
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export interface AuthContextType {
  user: User | null
  token: string | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  isLoading: boolean
}
