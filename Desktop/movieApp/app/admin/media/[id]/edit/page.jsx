'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

export default function EditMediaPage() {
  const { id } = useParams();
  const router = useRouter();
  const [media, setMedia] = useState(null);
  const [form, setForm] = useState({});

  useEffect(() => {
    fetch(`/api/admin/media/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setMedia(data);
        setForm({
          title: data.title,
          genre: data.genre,
          description: data.description,
        });
      });
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch(`/api/admin/media/${id}`, {
      method: 'PUT',
      body: JSON.stringify(form),
      headers: { 'Content-Type': 'application/json' },
    });
    router.push('/admin/media');
  };

  if (!media) return <p className="text-white p-4">Loading...</p>;

  return (
    <div className="p-6 text-white max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Edit Media</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Title"
          className="w-full p-2 bg-neutral-800 text-white rounded"
        />
        <input
          type="text"
          name="genre"
          value={form.genre}
          onChange={handleChange}
          placeholder="Genre"
          className="w-full p-2 bg-neutral-800 text-white rounded"
        />
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description"
          rows={4}
          className="w-full p-2 bg-neutral-800 text-white rounded"
        />
        <button type="submit" className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded">
          Save Changes
        </button>
      </form>
    </div>
  );
}
