import React from "react";

const holidayData = [
  {
    img: "https://upload.wikimedia.org/wikipedia/commons/0/0c/Maharajas%27_Express_train.jpg",
    title: "Maharajas' Express",
    desc: "Redefining Royalty, Luxury and Comfort, Maharajas' express takes you on a sojourn to the era of bygone stately splendour of princely states. Sylvan furnishings, elegant ambience and modern amenities are amalgamated for an 'Experience Unsurpassed'. It has been a winner of 'World's Leading Luxury train' by World Travel Awards consecutively for last six years.",
  },
  {
    img: "https://upload.wikimedia.org/wikipedia/commons/2/2e/Phra_Buddha_Chinnarat_in_Wat_Phra_Si_Rattana_Mahathat.jpg",
    title: "International Packages",
    desc: "Best deals in International Holiday packages, handpicked by IRCTC! For Thailand, Dubai, Sri Lanka, Hong Kong, China, Macau, Bhutan, Nepal, UK, Europe, USA, Australia etc. The packages are inclusive of sightseeing, meals, visa charges and overseas medical insurance to give you a hassle-free and memorable experience.",
  },
  {
    img: "https://upload.wikimedia.org/wikipedia/commons/1/1f/Naini_Lake%2C_Nainital.jpg",
    title: "Domestic Air Packages",
    desc: "Be it the spiritual devotee seeking blessings of Tirupati, Shirdi or Mata Vaishno Devi or the leisure traveller wanting to relish the Blue mountains of North East, Sand-dunes of Rajasthan, Hamlets of Ladakh, Wonders of Himalayas, Serene lakes or Picturesque Islands, IRCTC has it all. Discover India through IRCTC!",
  },
];

export default function Holiday() {
  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold text-center mb-10">HOLIDAYS</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {holidayData.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
          >
            <img
              src={item.img}
              alt={item.title}
              className="h-56 w-full object-cover"
            />
            <div className="p-5">
              <h2 className="text-xl font-semibold mb-3">{item.title}</h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
