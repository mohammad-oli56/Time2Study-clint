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

  if (isLoading) return <Loading></Loading>

  return (
    <div className="p-4 w-full max-w-screen-xl mx-auto">
      <h1 className="text-2xl w-full bg-gray-100 font-bold mb-6 text-center">All Users</h1>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or email"
          className="input input-bordered w-full max-w-xs"
        />
        <button onClick={handleSearch} className="btn btn-primary">Search</button>
      </div>

      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Current Role</th>
              <th>Change Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <UserCard key={user._id} user={user} refetch={refetch} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllUsers;
