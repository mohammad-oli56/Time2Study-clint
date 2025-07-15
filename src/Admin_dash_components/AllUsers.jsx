import React, { useContext } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import UserCard from './UserCard';
import { AuthContext } from "../contex/AuthContex";

const AllUsers = () => {
    const { userprofile } = useContext(AuthContext);
console.log(userprofile)

   const { data: users = [], isLoading, refetch } = useQuery({
  queryKey: ['all-users', userprofile?.email], // include email to cache separately
  enabled: !!userprofile?.email, // wait until email exists
  queryFn: async () => {
    const res = await axios.get(
      `${import.meta.env.VITE_SERVER_URL}/all-users?adminEmail=${userprofile.email}`
    );
    return res.data;
  },
});

    if (isLoading) {
        return <p>Loading...</p>;
    }

    return (
       <div className="p-4 w-full max-w-screen-xl mx-auto">
  <h1 className="text-2xl w-[800px] bg-gray-100 font-bold mb-6 text-center">All Users</h1>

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
