function OrderPanel({
  items,
  totalAmount,
  onIncrease,
  onDecrease,
  onCompletePayment,
}) {
  return (
    <div className="card panel-card h-100 border-0">
      <div className="card-body p-4">
        <h2 className="panel-title">Aktif Sipariş</h2>
        <p className="text-muted mb-4">
          Seçilen ürünleri buradan yönetin.
        </p>

        {items.length === 0 ? (
          <div className="empty-order-box">Henüz sipariş eklenmedi.</div>
        ) : (
          <div className="d-grid gap-3 mb-4">
            {items.map((item) => (
              <div key={item.id} className="order-item-card">
                <div>
                  <h3 className="order-item-title mb-1">{item.name}</h3>
                  <div className="order-item-price">
                    ₺{item.price} x {item.quantity}
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2">
                  <button
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => onDecrease(item.id)}
                  >
                    -
                  </button>
                  <span className="quantity-badge">{item.quantity}</span>
                  <button
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => onIncrease(item.id)}
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="total-box d-flex justify-content-between align-items-center">
          <span>Toplam</span>
          <strong>₺{totalAmount}</strong>
        </div>

        <button
          className="btn btn-success w-100 mt-4"
          disabled={items.length === 0}
          onClick={onCompletePayment}
        >
          Ödeme Al
        </button>
      </div>
    </div>
  )
}

export default OrderPanel