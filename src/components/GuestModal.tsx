import React, { useState } from 'react';
import { Guest } from './MainScreen';

interface GuestModalProps {
  onClose: () => void;
  onSubmit: (guests: Guest[]) => void;
  initialGuests: Guest[];
}

interface GuestForm extends Guest {
  errors: {
    name?: string;
  };
}

const GuestModal: React.FC<GuestModalProps> = ({ onClose, onSubmit, initialGuests }) => {
  const [guestFields, setGuestFields] = useState<GuestForm[]>(
    initialGuests.length > 0
      ? initialGuests.map(g => ({ ...g, errors: {} }))
      : [{ name: '', contact: '', email: '', errors: {} }]
  );

  const handleChange = (index: number, field: keyof Guest, value: string) => {
    const updated = [...guestFields];
    updated[index] = {
      ...updated[index],
      [field]: value
    } as GuestForm;
    setGuestFields(updated);
  };

  const handleAddGuest = () => {
    setGuestFields([...guestFields, { name: '', contact: '', email: '', errors: {} }]);
  };

  const handleRemoveGuest = (index: number) => {
    const updated = guestFields.filter((_, i) => i !== index);
    setGuestFields(updated);
  };

  const handleSubmit = () => {
    let valid = true;
    const validated = guestFields.map(guest => {
      const errors: any = {};
      if (!guest.name.trim()) {
        errors.name = 'Name is required';
        valid = false;
      }
      return { ...guest, errors };
    });

    if (valid) {
      const cleanGuests = validated.map(({ name, contact, email }) => ({ name, contact, email }));
      onSubmit(cleanGuests);
    } else {
      setGuestFields(validated);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Add Guests</h2>

        {guestFields.map((guest, index) => (
          <div className="guest-form" key={index}>
            <input
              type="text"
              placeholder="Guest Name *"
              value={guest.name}
              onChange={(e) => handleChange(index, 'name', e.target.value)}
            />
            {guest.errors.name && <span className="error">{guest.errors.name}</span>}

            <input
              type="text"
              placeholder="Contact Number"
              value={guest.contact}
              onChange={(e) => handleChange(index, 'contact', e.target.value)}
            />

            <input
              type="email"
              placeholder="Email"
              value={guest.email}
              onChange={(e) => handleChange(index, 'email', e.target.value)}
            />

            <button className="remove-btn" onClick={() => handleRemoveGuest(index)}>Remove</button>
          </div>
        ))}

        <button className="btn" onClick={handleAddGuest}>Add Another Guest</button>

        <div className="modal-actions">
          <button className="btn" onClick={handleSubmit}>Submit</button>
          <button className="btn cancel" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default GuestModal;
