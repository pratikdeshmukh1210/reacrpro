import { useState } from "react";

const users = [
     { id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "9876543210",
    rating: 4.5,
    avatar: "https://i.pravatar.cc/150?img=1",
    joinedDate: "2023-01-15",
    totalOrders: 24,
  },
  {
    id: 2,
    name: "Sarah Smith",
    email: "sarah.smith@example.com",
    phone: "9876543211",
    rating: 4.8,
    avatar: "https://i.pravatar.cc/150?img=2",
    joinedDate: "2023-02-20",
    totalOrders: 31,
  },
  {
    id: 3,
    name: "Mike Johnson",
    email: "mike.johnson@example.com",
    phone: "9876543212",
    rating: 3.9,
    avatar: "https://i.pravatar.cc/150?img=3",
    joinedDate: "2023-03-10",
    totalOrders: 12,
  },
  {
    id: 4,
    name: "Emily Davis",
    email: "emily.davis@example.com",
    phone: "9876543213",
    rating: 4.2,
    avatar: "https://i.pravatar.cc/150?img=4",
    joinedDate: "2023-01-25",
    totalOrders: 18,
  },
  {
    id: 5,
    name: "David Wilson",
    email: "david.wilson@example.com",
    phone: "9876543214",
    rating: 4.7,
    avatar: "https://i.pravatar.cc/150?img=5",
    joinedDate: "2023-04-05",
    totalOrders: 27,
  },
  {
    id: 6,
    name: "Lisa Brown",
    email: "lisa.brown@example.com",
    phone: "9876543215",
    rating: 3.5,
    avatar: "https://i.pravatar.cc/150?img=6",
    joinedDate: "2023-05-12",
    totalOrders: 8,
  },
  {
    id: 7,
    name: "James Taylor",
    email: "james.taylor@example.com",
    phone: "9876543216",
    rating: 4.6,
    avatar: "https://i.pravatar.cc/150?img=7",
    joinedDate: "2023-02-28",
    totalOrders: 22,
  },
  {
    id: 8,
    name: "Maria Garcia",
    email: "maria.garcia@example.com",
    phone: "9876543217",
    rating: 4.9,
    avatar: "https://i.pravatar.cc/150?img=8",
    joinedDate: "2023-01-08",
    totalOrders: 35,
  },
  {
    id: 9,
    name: "Robert Martinez",
    email: "robert.martinez@example.com",
    phone: "9876543218",
    rating: 3.2,
    avatar: "https://i.pravatar.cc/150?img=9",
    joinedDate: "2023-06-15",
    totalOrders: 5,
  },
  {
    id: 10,
    name: "Jennifer Lee",
    email: "jennifer.lee@example.com",
    phone: "9876543219",
    rating: 4.4,
    avatar: "https://i.pravatar.cc/150?img=10",
    joinedDate: "2023-03-22",
    totalOrders: 19,
  },
  {
    id: 11,
    name: "Christopher White",
    email: "chris.white@example.com",
    phone: "9876543220",
    rating: 4.1,
    avatar: "https://i.pravatar.cc/150?img=11",
    joinedDate: "2023-04-18",
    totalOrders: 14,
  },
  {
    id: 12,
    name: "Amanda Harris",
    email: "amanda.harris@example.com",
    phone: "9876543221",
    rating: 4.3,
    avatar: "https://i.pravatar.cc/150?img=12",
    joinedDate: "2023-02-05",
    totalOrders: 21,
  },
  {
    id: 13,
    name: "Daniel Clark",
    email: "daniel.clark@example.com",
    phone: "9876543222",
    rating: 1.8,
    avatar: "https://i.pravatar.cc/150?img=13",
    joinedDate: "2023-07-10",
    totalOrders: 2,
  },
  {
    id: 14,
    name: "Jessica Lewis",
    email: "jessica.lewis@example.com",
    phone: "9876543223",
    rating: 1.5,
    avatar: "https://i.pravatar.cc/150?img=14",
    joinedDate: "2023-08-20",
    totalOrders: 1,
  },
  {
    id: 15,
    name: "Matthew Walker",
    email: "matthew.walker@example.com",
    phone: "9876543224",
    rating: 2.3,
    avatar: "https://i.pravatar.cc/150?img=15",
    joinedDate: "2023-06-05",
    totalOrders: 4,
  },
];

const ratingOptions = [
  { label: "All Ratings", min: 0, max: Infinity },
  { label: "Below 2", min: 0, max: 1.99 },
  { label: "Below 3", min: 2, max: 2.99 },
  { label: "3 Stars & Above", min: 3, max: Infinity },
];

export default function UsersDashboard() {
  const [selected, setSelected] = useState(ratingOptions[0]);

  const filteredUsers = users.filter(
    u => u.rating >= selected.min && u.rating <= selected.max
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-gray-900 text-white flex">
      

            <main className="flex-1 p-8">
        <h2 className="text-3xl font-semibold mb-1">Users</h2>
        <p className="text-gray-400 mb-6">Manage and filter users ({filteredUsers.length} users)</p>

        <div className="bg-black/40 p-6 rounded-xl mb-8">
          <label className="block text-sm mb-2">User Rating</label>
          <select
            className="bg-gray-900 border border-gray-700 rounded px-4 py-2"
            onChange={e => setSelected(ratingOptions[e.target.selectedIndex])}
          >
            {ratingOptions.map(opt => (
              <option key={opt.label}>{opt.label}</option>
            ))}
          </select>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUsers.map(user => (
            <div key={user.id} className="bg-black/50 p-5 rounded-xl shadow-lg">
              <div className="flex items-center gap-4 mb-4">
                <img src={user.avatar} className="w-14 h-14 rounded-full" />
                <div>
                  <h3 className="font-semibold">{user.name}</h3>
                  <p className="text-yellow-400 text-sm">★ {user.rating}</p>
                </div>
              </div>
              <div className="text-sm text-gray-400 space-y-1">
                <p>📧 {user.email}</p>
                <p>📱 {user.phone}</p>
                <p>📦 {user.totalOrders} orders</p>
                <p>📅 Joined {user.joinedDate}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
