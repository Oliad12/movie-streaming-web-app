'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CreateMediaPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    title: '',
    description: '',
    genre: '',
    type: 'movie',
    releaseDate: '',
    posterUrl: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch('/api/admin/media', {
      method: 'POST',
      body: JSON.stringify(form),
      headers: { 'Content-Type': 'application/json' },
    });

    router.push('/admin/media');
  };

  return (
    <div className="p-6 max-w-2xl mx-auto text-white">
      <h1 className="text-2xl font-bold mb-6">Add New Media</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          className="w-full p-2 bg-neutral-800 rounded"
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="w-full p-2 bg-neutral-800 rounded"
        />

        <input
          name="genre"
          placeholder="Genre"
          value={form.genre}
          onChange={handleChange}
          className="w-full p-2 bg-neutral-800 rounded"
        />

        <select
          name="type"
          value={form.type}
          onChange={handleChange}
          className="w-full p-2 bg-neutral-800 rounded"
        >
          <option value="movie">Movie</option>
          <option value="tv">TV Show</option>
        </select>

        <input
          type="date"
          name="releaseDate"
          value={form.releaseDate}
          onChange={handleChange}
          className="w-full p-2 bg-neutral-800 rounded"
        />

        <input
          name="posterUrl"
          placeholder="Poster Image URL"
          value={form.posterUrl}
          onChange={handleChange}
          className="w-full p-2 bg-neutral-800 rounded"
        />

        <button type="submit" className="bg-green-600 px-4 py-2 rounded hover:bg-green-500">
          Add Media
        </button>
      </form>
    </div>
  );
}
