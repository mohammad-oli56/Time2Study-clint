import React, { useContext, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import UserCard from './UserCard';
import { AuthContext } from "../contex/AuthContex";
import Loading from '../Components/Loding';

const AllUsers = () => {
  const { userprofile } = useContext(AuthContext);
  const [search, setSearch] = useState("");
  const [searchText, setSearchText] = useState("");

  const { data: users = [], isLoading, refetch } = useQuery({
    queryKey: ['all-users', userprofile?.email, searchText],
    enabled: !!userprofile?.email,
    queryFn: async () => {
      const res = await axios.get(
        `${import.meta.env.VITE_SERVER_URL}/all-users?adminEmail=${userprofile.email}&search=${searchText}`
      );
      return res.data;
    },
  });

  const handleSearch = () => {
    setSearchText(search);
  };

  if (isLoading) return <Loading />;

  return (
    <div className=" w-full max-w-screen-xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-center py-2 rounded bg-gray-100">
        All Users
      </h1>

      {/* Search */}
      <div className="flex flex-col sm:flex-row gap-2 mb-6 justify-center items-center">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or email"
          className="input input-bordered w-full sm:w-80"
        />
        <button onClick={handleSearch} className="btn btn-primary w-full sm:w-auto">
          Search
        </button>
      </div>

      {/* Table for md+ screens */}
      <div className="hidden md:block overflow-x-auto">
        <table className="table w-full border border-gray-200 rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border">Name</th>
              <th className="p-3 border">Email</th>
              <th className="p-3 border">Status</th>
              <th className="p-3 border">Role</th>
              <th className="p-3 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <UserCard key={user._id} user={user} refetch={refetch} />
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden flex flex-col gap-4">
        {users.map((user) => (
          <div key={user._id} className="p-4 rounded-lg shadow border bg-white flex flex-col gap-2">
            <div className="flex flex-col gap-1">
              <p className="text-sm"><strong>Name:</strong> {user.name}</p>
              <p className="text-sm"><strong>Email:</strong> {user.email}</p>
              <p className="text-sm"><strong>Status:</strong> {user.status}</p>
              <p className="text-sm"><strong>Role:</strong> {user.role}</p>
            </div>

            {/* Mobile Actions */}
            <div className="mt-2 flex flex-wrap gap-2">
              <UserCard user={user} refetch={refetch} mobile />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllUsers;
