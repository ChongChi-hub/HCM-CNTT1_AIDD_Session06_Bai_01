import {useState} from 'react';
import {createRoot} from 'react-dom/client';
import BookingForm from './BookingForm.jsx';
import Rooms from './Rooms.jsx';
import MyBookings from './MyBookings.jsx';
import './styles.css';

const TITLES = {
  book: 'Đặt phòng họp',
  rooms: 'Phòng họp',
  my: 'Lịch của tôi',
};

function App() {
  const [screen, setScreen] = useState('rooms');
  const [selectedRoomId, setSelectedRoomId] = useState(null);

  const handleBookRoom = (roomId) => {
    setSelectedRoomId(roomId ?? null);
    setScreen('book');
  };

  return (
    <div className="app-shell">
      <header className="top-bar">
        <div className="top-bar-inner">
          <span className="brand">Đặt phòng họp</span>
          <nav className="nav-tabs" aria-label="Điều hướng chính">
            <button
              type="button"
              className={screen === 'book' ? 'nav-tab active' : 'nav-tab'}
              onClick={() => setScreen('book')}
            >
              Đặt phòng
            </button>
            <button
              type="button"
              className={screen === 'rooms' ? 'nav-tab active' : 'nav-tab'}
              onClick={() => setScreen('rooms')}
            >
              Phòng họp
            </button>
            <button
              type="button"
              className={screen === 'my' ? 'nav-tab active' : 'nav-tab'}
              onClick={() => setScreen('my')}
            >
              Lịch của tôi
            </button>
          </nav>
        </div>
      </header>
      <main className="main-content">
        <h1 className="page-title">{TITLES[screen]}</h1>
        {screen === 'book' && <BookingForm initialRoomId={selectedRoomId} />}
        {screen === 'rooms' && <Rooms onBookRoom={handleBookRoom} />}
        {screen === 'my' && <MyBookings />}
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
