import React, { useEffect, useState } from 'react';
import GuestModal from './GuestModal';

export interface Guest {
  id?: number;
  name: string;
  contact: string;
  email: string;
}

const MainScreen: React.FC = () => {
  const [guests, setGuests] = useState<Guest[]>([]);
  const [isMainOpen, setIsMainOpen] = useState(false);

  const fetchGuests = async () => {
    try {
      const res = await fetch('http://localhost:8081/api/guests');
      const data = await res.json();
      setGuests(data);
    } catch (error) {
      console.error('Failed to fetch guests:', error);
    }
  };

  const handleGuestSubmit = async (guestList: Guest[]) => {
    try {
      const res = await fetch('http://localhost:8081/api/guests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(guestList.map(({ name, contact, email }) => ({ name, contact, email })))
      });
      if (res.ok) {
        const data = await res.json();
        setGuests(data);
        setIsMainOpen(false);
      }else {
      console.error('Failed to save guests. Status:', res.status);
    }

    } catch (error) {
      console.error('Failed to submit guests:', error);
    }
  };

  useEffect(() => {
    fetchGuests();
  }, []);

  const handleDelete = async (id: number | undefined) => {
    if (!id) return;
    try {
      await fetch(`http://localhost:8081/api/guests/${id}`, { method: 'DELETE' });
      fetchGuests();
    } catch (error) {
      console.error('Failed to delete guest:', error);
    }
  };

  return (
    <div className='container'>
      <h1>Guest Registration</h1>
      <button className='btn' onClick={() => setIsMainOpen(true)}>Add Guests</button>

      {isMainOpen && (
        <GuestModal
          onClose={() => setIsMainOpen(false)}
          onSubmit={handleGuestSubmit}
          initialGuests={[]}
        />
      )}

      {guests.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Contact</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {guests.map((guest) => (
              <tr key={guest.id}>
                <td>{guest.name}</td>
                <td>{guest.email}</td>
                <td>{guest.contact}</td>
                <td>
                  <button onClick={() => handleDelete(guest.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default MainScreen;
