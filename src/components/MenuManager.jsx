import { useEffect, useState } from 'react'

function MenuManager({
  menuItems,
  isLoading,
  onAddMenuItem,
  onUpdateMenuItemPrice,
  onDeleteMenuItem,
}) {
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [editPrices, setEditPrices] = useState({})

  useEffect(() => {
    setEditPrices((prev) =>
      Object.fromEntries(
        menuItems.map((item) => [item.id, prev[item.id] ?? item.price])
      )
    )
  }, [menuItems])

  const handleAddProduct = async (e) => {
    e.preventDefault()

    const trimmedName = name.trim()
    const numericPrice = Number(price)

    if (!trimmedName || !numericPrice || numericPrice <= 0) {
      return
    }

    await onAddMenuItem(trimmedName, numericPrice)
    setName('')
    setPrice('')
  }

  const handleEditPriceChange = (id, value) => {
    setEditPrices((prev) => ({
      ...prev,
      [id]: value,
    }))
  }

  const handleSavePrice = async (id) => {
    const numericPrice = Number(editPrices[id])

    if (!numericPrice || numericPrice <= 0) {
      return
    }

    await onUpdateMenuItemPrice(id, numericPrice)
  }

  return (
    <div className="card panel-card h-100 border-0">
      <div className="card-body p-4">
        <h2 className="panel-title">Menü Yönetimi</h2>
        <p className="text-muted mb-4">
          Yeni ürün ekleyin, fiyat güncelleyin veya ürün silin.
        </p>

        <form className="d-grid gap-3 mb-4" onSubmit={handleAddProduct}>
          <input
            type="text"
            className="form-control form-control-lg"
            placeholder="Ürün adı"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={isLoading}
          />

          <input
            type="number"
            className="form-control form-control-lg"
            placeholder="Fiyat"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            disabled={isLoading}
          />

          <button type="submit" className="btn btn-primary btn-lg" disabled={isLoading}>
            Ürün Ekle
          </button>
        </form>

        {isLoading ? (
          <div className="empty-order-box">Menü verileri yükleniyor...</div>
        ) : (
          <div className="d-grid gap-3">
            {menuItems.map((item) => (
              <div key={item.id} className="manager-item-card">
                <div className="manager-item-header">
                  <div>
                    <h3 className="manager-item-title mb-1">{item.name}</h3>
                    <div className="manager-item-current-price">
                      Mevcut fiyat: ₺{item.price}
                    </div>
                  </div>

                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => onDeleteMenuItem(item.id)}
                  >
                    Sil
                  </button>
                </div>

                <div className="d-flex gap-2 mt-3">
                  <input
                    type="number"
                    className="form-control"
                    value={editPrices[item.id] ?? item.price}
                    onChange={(e) =>
                      handleEditPriceChange(item.id, e.target.value)
                    }
                  />

                  <button
                    className="btn btn-outline-dark"
                    onClick={() => handleSavePrice(item.id)}
                  >
                    Kaydet
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default MenuManager