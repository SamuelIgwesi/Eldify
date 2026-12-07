import React from "react";

export default function Songs() {
  const songs = [
    { id: 1, title: "Forever Yours", artist: "Adele", plays: 12000 },
    { id: 2, title: "Ocean Eyes", artist: "Billie Eilish", plays: 18500 },
    { id: 3, title: "Blinding Lights", artist: "The Weeknd", plays: 24000 },
    { id: 4, title: "Shape of You", artist: "Ed Sheeran", plays: 30000 },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Songs</h1>

      <div className="overflow-x-auto rounded-lg shadow-sm">
        <table className="min-w-full rounded-lg text-left">
          <thead className="bg-[#0A7692] text-white">
            <tr className="border-b border-gray-400">
              <th className="py-3 px-4">S/N</th>
              <th className="py-3 px-4">Title</th>
              <th className="py-3 px-4">Artist</th>
              <th className="py-3 px-4">Plays</th>
            </tr>
          </thead>
          <tbody className="text-black">
            {songs.map((song, index) => (
              <tr
                key={song.id}
                className="border-b border-gray-100 hover:bg-gray-50 transition"
              >
                <td className="py-3 px-4">{index + 1}</td>
                <td className="py-3 px-4">{song.title}</td>
                <td className="py-3 px-4">{song.artist}</td>
                <td className="py-3 px-4">{song.plays.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
