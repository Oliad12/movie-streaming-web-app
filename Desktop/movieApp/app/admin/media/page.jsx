'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Trash2, Pencil } from 'lucide-react';

export default function MediaManager() {
  const [media, setMedia] = useState([]);

  useEffect(() => {
    fetch('/api/admin/media')
      .then(res => res.json())
      .then(setMedia);
  }, []);

  const deleteMedia = async (id) => {
    if (!confirm('Delete this media?')) return;
    await fetch(`/api/admin/media/${id}`, { method: 'DELETE' });
    setMedia(media.filter((item) => item.id !== id));
  };

  return (
    <div className="p-6 text-black">
      <h1 className="text-2xl font-bold mb-4">Manage Media</h1>

      <Link href="/admin/media/new">
        <button className="mb-4 bg-green-600 hover:bg-green-500 px-4 py-2 rounded text-white">
          + Add New
        </button>
      </Link>

      <table className="w-full border-collapse border border-gray-700 text-sm">
        <thead className="bg-neutral-800 text-gray-300">
          <tr>
            <th className="p-2">Title</th>
            <th className="p-2">Type</th>
            <th className="p-2">Description</th>
            <th className="p-2">Genre</th>
            <th className="p-2">Release Date</th>
            <th className="p-2">Poster</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {media.map(item => (
            <tr key={item.id} className="border-t border-gray-700 text-white">
              <td className="p-2">{item.title}</td>
              <td className="p-2 capitalize">{item.type}</td>
              <td className="p-2">{item.description?.slice(0, 60)}...</td>
              <td className="p-2">{item.genre || 'N/A'}</td>
              <td className="p-2">{item.releaseDate?.slice(0, 10)}</td>
              <td className="p-2">
                {item.posterUrl ? (
                  <img src={item.posterUrl} alt="poster" className="w-16 h-auto rounded" />
                ) : (
                  'No Image'
                )}
              </td>
              <td className="p-2 space-x-2">
                <Link href={`/admin/media/${item.id}/edit`}>
                  <button className="text-blue-500 hover:text-blue-400">
                    <Pencil size={18} />
                  </button>
                </Link>
                <button
                  onClick={() => deleteMedia(item.id)}
                  className="text-red-500 hover:text-red-400"
                >
                  <Trash2 size={20} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
