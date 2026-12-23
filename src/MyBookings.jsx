import {useEffect, useState} from 'react';

function formatDateDMY(isoDate) {
  const [y, m, d] = isoDate.split('-');
  return `${d}/${m}/${y}`;
}

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [confirmingId, setConfirmingId] = useState(null);
  const [cancellingId, setCancellingId] = useState(null);

  useEffect(() => {
    let active = true;
    fetch('/api/bookings?owner=Nam')
      .then((r) => {
        if (!r.ok) throw new Error('Không tải được danh sách lịch đã đặt');
        return r.json();
      })
      .then((data) => {
        if (active) {
          setBookings(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const cancelBooking = async (id) => {
    setCancellingId(id);
    setError('');
    try {
      const response = await fetch(`/api/bookings/${id}/cancel`, {method: 'PATCH'});
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.error || 'Không thể hủy lịch');
      }
      setBookings((prev) =>
        prev.map((item) => (item.id === id ? {...item, cancelledAt: result.cancelledAt} : item)),
      );
      setConfirmingId(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setCancellingId(null);
    }
  };

  if (loading) return <p className="muted-text">Đang tải lịch của tôi...</p>;
  if (error) return <p className="error-text">{error}</p>;
  if (bookings.length === 0) return <p className="muted-text">Bạn chưa có lịch đặt phòng nào.</p>;

  return (
    <section aria-label="Lịch của tôi">
      <div className="card-grid">
        {bookings.map((b) => {
          const isCancelled = Boolean(b.cancelledAt);
          const isConfirming = confirmingId === b.id;
          const isCancelling = cancellingId === b.id;
          return (
            <article key={b.id} className="card">
              <h2 className="card-title">{b.title}</h2>
              <p className="card-meta">{b.roomName}</p>
              <p className="card-meta">
                {formatDateDMY(b.date)} · {b.startTime}–{b.endTime}
              </p>
              <div>
                <span className={isCancelled ? 'badge badge-cancelled' : 'badge badge-active'}>
                  {isCancelled ? 'Đã hủy' : 'Đã đặt'}
                </span>
              </div>
              {!isCancelled && !isConfirming && (
                <div className="card-actions">
                  <button
                    type="button"
                    className="btn-outline-danger"
                    onClick={() => setConfirmingId(b.id)}
                  >
                    Hủy lịch
                  </button>
                </div>
              )}
              {!isCancelled && isConfirming && (
                <div className="inline-confirm" role="alert">
                  <p className="inline-confirm-text">Xác nhận hủy lịch này?</p>
                  <div className="confirm-actions">
                    <button
                      type="button"
                      className="btn-primary"
                      disabled={isCancelling}
                      onClick={() => cancelBooking(b.id)}
                    >
                      {isCancelling ? 'Đang hủy...' : 'Xác nhận hủy'}
                    </button>
                    <button
                      type="button"
                      className="btn-secondary"
                      disabled={isCancelling}
                      onClick={() => setConfirmingId(null)}
                    >
                      Không
                    </button>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
