import {useEffect, useState} from 'react';

function formatDateDMY(isoDate) {
  const [y, m, d] = isoDate.split('-');
  return `${d}/${m}/${y}`;
}

export default function Rooms({onBookRoom}) {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [selectedDate, setSelectedDate] = useState('2026-12-14');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([
      fetch('/api/rooms').then((r) => {
        if (!r.ok) throw new Error('Không tải được danh sách phòng');
        return r.json();
      }),
      fetch(`/api/bookings?date=${encodeURIComponent(selectedDate)}`).then((r) => {
        if (!r.ok) throw new Error('Không tải được lịch phòng');
        return r.json();
      }),
    ])
      .then(([roomsData, bookingsData]) => {
        if (active) {
          setRooms(roomsData);
          setBookings(bookingsData);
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
  }, [selectedDate]);

  if (loading) return <p className="muted-text">Đang tải danh sách phòng...</p>;
  if (error) return <p className="error-text">{error}</p>;

  return (
    <section aria-label="Danh sách phòng họp">
      <div className="date-pill-row">
        <label className="date-pill">
          <span>Ngày: {formatDateDMY(selectedDate)}</span>
          <input
            type="date"
            className="date-pill-input"
            aria-label="Chọn ngày xem phòng"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </label>
      </div>
      <div className="card-grid">
        {rooms.map((room) => {
          const roomBookings = bookings.filter((b) => b.roomId === room.id);
          return (
            <article key={room.id} className="card">
              <h2 className="card-title">{room.name}</h2>
              <p className="card-meta">Sức chứa: {room.capacity} người</p>
              {roomBookings.length === 0 ? (
                <p className="card-meta">Còn trống cả ngày</p>
              ) : (
                roomBookings.map((b) => (
                  <p key={b.id} className="card-meta">
                    {b.startTime}–{b.endTime} đã đặt
                  </p>
                ))
              )}
              <div className="card-actions">
                <button type="button" className="btn-primary" onClick={() => onBookRoom(room.id)}>
                  Đặt phòng này
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
