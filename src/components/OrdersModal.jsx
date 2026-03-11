function OrdersModal({ isOpen, onClose, orders, isLoading }) {
  if (!isOpen) {
    return null
  }

  const formatDate = (createdAt) => {
    if (!createdAt) {
      return '-'
    }

    const date = createdAt.toDate ? createdAt.toDate() : new Date(createdAt)
    return date.toLocaleString('tr-TR')
  }

  return (
    <div className="orders-modal-overlay" onClick={onClose}>
      <div className="orders-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="orders-modal-header">
          <div>
            <h2 className="panel-title mb-1">Siparişler</h2>
            <p className="text-muted mb-0">
              Tamamlanan siparişleri görüntüleyin.
            </p>
          </div>

          <button className="btn btn-outline-secondary btn-sm" onClick={onClose}>
            Kapat
          </button>
        </div>

        <div className="orders-modal-body">
          {isLoading ? (
            <div className="empty-order-box">Siparişler yükleniyor...</div>
          ) : orders.length === 0 ? (
            <div className="empty-order-box">Henüz tamamlanmış sipariş yok.</div>
          ) : (
            <div className="d-grid gap-3">
              {orders.map((order) => (
                <div key={order.id} className="history-order-card">
                  <div className="history-order-top">
                    <div>
                      <h3 className="history-order-number mb-1">
                        {order.orderNumber}
                      </h3>
                      <div className="history-order-date">
                        {formatDate(order.createdAt)}
                      </div>
                    </div>

                    <div className="history-order-total">
                      ₺{order.totalAmount}
                    </div>
                  </div>

                  <div className="history-order-items mt-3">
                    {order.items?.map((item, index) => (
                      <div
                        key={`${order.id}-${item.id}-${index}`}
                        className="history-order-item"
                      >
                        <span>
                          {item.name} x {item.quantity}
                        </span>
                        <span>₺{item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default OrdersModal