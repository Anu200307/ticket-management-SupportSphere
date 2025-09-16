import React from "react";
import { useTicket } from "./TicketProvider";
import { useParams } from "react-router-dom";
const View = () => {
  const { tickets, deleteTicket, updateStatus } = useTicket();
  const { id } = useParams();
  const ticket = tickets.filter((tick) => tick.id === id);

  return (
    <div className="flex justify-center items-center py-6 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-lg mx-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
        <div className="p-6 sm:p-8">
          <h5 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">
            <span className="font-semibold">Title:</span> {ticket[0].title}
          </h5>

          <div className="flex flex-col gap-2 text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            <p>
              <span className="font-semibold">ID:</span> {ticket[0].id}
            </p>
            <p>
              <span className="font-semibold">Created:</span>{" "}
              {ticket[0].createDate}
            </p>
            <p>
              <span className="font-semibold">Priority:</span>{" "}
              <span
                className={`ml-1 p-2 rounded-2xl text-xs sm:text-sm font-medium ${
                  ticket[0].priority === "high"
                    ? "bg-red-300 text-red-800 dark:bg-red-700 dark:text-red-100"
                    : ticket[0].priority === "medium"
                    ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-700 dark:text-yellow-100"
                    : "bg-green-100 text-green-800 dark:bg-green-700 dark:text-green-100"
                }`}
              >
                {ticket[0].priority}
              </span>
            </p>
            <p>
              <span className="font-semibold">Status:</span>{" "}
              <span
                className={`ml-1 px-2 py-0.5 rounded-full text-xs sm:text-sm font-medium ${
                  ticket[0].status === "open"
                    ? "bg-green-100 text-green-800 dark:bg-green-700 dark:text-green-100"
                    : ticket[0].status === "in-progress"
                    ? "bg-yellow-400 text-yellow-800 dark:bg-yellow-700 dark:text-yellow-100"
                    : "bg-blue-300 text-gray-800 dark:bg-gray-700 dark:text-gray-100"
                }`}
              >
                {ticket[0].status}
              </span>
            </p>
          </div>

          <p className="mt-6 text-gray-700 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
            <span className="font-semibold">Description:</span>{" "}
            {ticket[0].description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default View;
