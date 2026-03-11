function MenuList({ items, isLoading, onAddToOrder }) {
  return (
    <div className="card panel-card h-100 border-0">
      <div className="card-body p-4">
        <h2 className="panel-title">Menü</h2>
        <p className="text-muted mb-4">Ürün seçerek sipariş oluşturun.</p>

        {isLoading ? (
          <div className="empty-order-box">Menü yükleniyor...</div>
        ) : items.length === 0 ? (
          <div className="empty-order-box">Menüde ürün bulunmuyor.</div>
        ) : (
          <div className="d-grid gap-3">
            {items.map((item) => (
              <div key={item.id} className="menu-item-card">
                <div>
                  <h3 className="menu-item-title mb-1">{item.name}</h3>
                  <div className="menu-item-price">₺{item.price}</div>
                </div>

                <button
                  className="btn btn-dark"
                  onClick={() => onAddToOrder(item)}
                >
                  Ekle
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default MenuList