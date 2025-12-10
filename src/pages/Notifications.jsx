import React from "react";
import Counter from "@/features/counter/Counter";

function Notifications() {
  return (
    <>
      <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">Notifications</h2>
      </div>
      <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow mt-4">
        <Counter />
      </div>
    </> 
  );
};

export default Notifications;
