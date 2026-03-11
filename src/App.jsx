import { useEffect, useMemo, useState } from 'react'
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore'
import MenuList from './components/MenuList'
import OrderPanel from './components/OrderPanel'
import MenuManager from './components/MenuManager'
import OrdersModal from './components/OrdersModal'
import { db } from './firebase/config'
import './styles/app.css'

const initialMenu = [
  { name: 'Cheeseburger', price: 220 },
  { name: 'Pizza', price: 280 },
  { name: 'Kola', price: 60 },
  { name: 'Patates Kızartması', price: 110 },
]

function App() {
  const [menuItems, setMenuItems] = useState([])
  const [orderItems, setOrderItems] = useState(() => {
    const savedOrder = localStorage.getItem('orderItems')
    return savedOrder ? JSON.parse(savedOrder) : []
  })
  const [isMenuLoading, setIsMenuLoading] = useState(true)
  const [orders, setOrders] = useState([])
  const [isOrdersLoading, setIsOrdersLoading] = useState(true)
  const [isOrdersModalOpen, setIsOrdersModalOpen] = useState(false)

  useEffect(() => {
    const seedMenu = async () => {
      const snapshot = await getDocs(collection(db, 'menuItems'))

      if (snapshot.empty) {
        for (const item of initialMenu) {
          await addDoc(collection(db, 'menuItems'), item)
        }
      }
    }

    seedMenu()
  }, [])

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'menuItems'), (snapshot) => {
      const items = snapshot.docs.map((item) => ({
        id: item.id,
        ...item.data(),
      }))

      setMenuItems(items)
      setIsMenuLoading(false)
    })

    return () => unsubscribe()
  }, [])

  useEffect(() => {
    const ordersQuery = query(
      collection(db, 'orders'),
      orderBy('createdAt', 'desc')
    )

    const unsubscribe = onSnapshot(ordersQuery, (snapshot) => {
      const items = snapshot.docs.map((item) => ({
        id: item.id,
        ...item.data(),
      }))

      setOrders(items)
      setIsOrdersLoading(false)
    })

    return () => unsubscribe()
  }, [])

  useEffect(() => {
    localStorage.setItem('orderItems', JSON.stringify(orderItems))
  }, [orderItems])

  const addToOrder = (product) => {
    setOrderItems((prev) => {
      const existingItem = prev.find((item) => item.id === product.id)

      if (existingItem) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const increaseQuantity = (id) => {
    setOrderItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    )
  }

  const decreaseQuantity = (id) => {
    setOrderItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  const totalAmount = useMemo(() => {
    return orderItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    )
  }, [orderItems])

  const completePayment = async () => {
    if (orderItems.length === 0) {
      return
    }

    const orderNumber = `SP-${Date.now()}`

    await addDoc(collection(db, 'orders'), {
      orderNumber,
      items: orderItems.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      totalAmount,
      status: 'paid',
      createdAt: serverTimestamp(),
    })

    setOrderItems([])
    localStorage.removeItem('orderItems')
  }

  const addMenuItem = async (name, price) => {
    await addDoc(collection(db, 'menuItems'), {
      name,
      price,
    })
  }

  const updateMenuItemPrice = async (id, price) => {
    await updateDoc(doc(db, 'menuItems', id), {
      price,
    })

    setOrderItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, price } : item))
    )
  }

  const deleteMenuItem = async (id) => {
    await deleteDoc(doc(db, 'menuItems', id))
    setOrderItems((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <div className="app-shell">
      <div className="container py-4 py-md-5">
        <div className="top-bar mb-4">
          <div>
            <h1 className="app-title">Restoran Sipariş Paneli</h1>
            <p className="app-subtitle mb-0">
              Menü, sipariş ve ödeme işlemlerini tek ekrandan yönetin.
            </p>
          </div>

          <button
            className="btn btn-outline-dark"
            onClick={() => setIsOrdersModalOpen(true)}
          >
            Siparişler
          </button>
        </div>

        <div className="row g-4">
          <div className="col-12 col-lg-4">
            <MenuList
              items={menuItems}
              isLoading={isMenuLoading}
              onAddToOrder={addToOrder}
            />
          </div>

          <div className="col-12 col-lg-4">
            <OrderPanel
              items={orderItems}
              totalAmount={totalAmount}
              onIncrease={increaseQuantity}
              onDecrease={decreaseQuantity}
              onCompletePayment={completePayment}
            />
          </div>

          <div className="col-12 col-lg-4">
            <MenuManager
              menuItems={menuItems}
              isLoading={isMenuLoading}
              onAddMenuItem={addMenuItem}
              onUpdateMenuItemPrice={updateMenuItemPrice}
              onDeleteMenuItem={deleteMenuItem}
            />
          </div>
        </div>
      </div>

      <OrdersModal
        isOpen={isOrdersModalOpen}
        onClose={() => setIsOrdersModalOpen(false)}
        orders={orders}
        isLoading={isOrdersLoading}
      />
    </div>
  )
}

export default App