import { useState } from "react";
const cinema = [
  {
    id: 1,
    name: "Cinema 1",
    location: "Location 1",
    img: "/image.jpg",
  },
  {
    id: 2,
    name: "Cinema 2",
    location: "Location 2",
    img: "/images.jfif",
  },
  {
    id: 3,
    name: "Cinema 3",
    location: "Location 3",
    img: "/image.jpg",
  },
  {
    id: 4,
    name: "Cinema 4",
    location: "Location 4",
    img: "/images.jfif",
  },
  {
    id: 5,
    name: "Cinema 5",
    location: "Location 5",
    img: "/12.jpg",
  },
  {
    id: 6,
    name: "Cinema 6",
    location: "Location 6",
    img: "/image.jpg",
  },
  {
    id: 7,
    name: "Cinema 7",
    location: "Location 7",
    img: "/12.jpg",
  },
];

const Section = () => {
  const [search, setSearch] = useState("");
  const filteredCinema = cinema.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );
  if (cinema.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-gray-800">
        <h1 className="text-2xl md:text-4xl font-bold text-gray-400 animate-pulse">
          🎬 Кинотеатры скоро появятся
        </h1>
      </div>
    );
  }

  return (
    <section className="px-4 py-10 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:justify-between items-center mb-8">
        <h1 className="text-3xl font-bold  mb-8">🎥 Кинотеатры</h1>
        <form
          action="input"
          className="flex   items-center border rounded-md bg-white"
        >
          <input
            onChange={(e) => setSearch(e.target.value)}
            type="text"
            placeholder="Поиск..."
            className=" p-2 rounded-md "
          />
        </form>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredCinema.map((item) => (
          <div
            key={item.id}
            className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer"
          >
            <img
              src={item.img}
              alt={item.name}
              className="h-100 w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition duration-300" />

            <div className="absolute bottom-0 p-4 text-white z-10">
              <h2 className="text-lg font-semibold">{item.name}</h2>
              <p className="text-sm text-gray-300">{item.location}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Section;
