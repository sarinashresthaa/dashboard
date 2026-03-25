import { useState } from "react";
import { useGetAllUserApi } from "../hooks/useUsers";

const Dashboard = () => {
  const { data, isLoading, isError } = useGetAllUserApi();
  const [search, setSearch] = useState("");
  if (isLoading) {
    return <div>Loading data...</div>;
  }
  if (isError) {
    return <div className="text-red-500">Something went wrong...</div>;
  }

  const filteredUsers = data?.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div className="m-4">
      <input
        type="text"
        placeholder="Search users..."
        className="border p-2 w-full mb-4"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="grid grid-cols-4 gap-4">
        {filteredUsers?.map((user) => (
          <div
            key={user.id}
            className="border p-2 flex flex-col justify-center items-center"
          >
            <div className="font-bold">{user.name}</div>
            <div>{user.email}</div>
            <div>{user.company.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
