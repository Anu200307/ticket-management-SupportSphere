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
          {/* Title */}
          <div className="mb-6">
            <h5 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              {ticket[0].title}
            </h5>
          </div>

          {/* Meta Info */}
          <div className="space-y-3 mb-6">
            <div className="flex items-center">
              <span className="font-semibold text-gray-700 dark:text-gray-300 w-24">ID:</span>
              <span className="text-gray-800 dark:text-gray-200">{ticket[0].id}</span>
            </div>

            <div className="flex items-center">
              <span className="font-semibold text-gray-700 dark:text-gray-300 w-24">Created:</span>
              <span className="text-gray-800 dark:text-gray-300">{ticket[0].createDate}</span>
            </div>

            {/* Priority Badge */}
            <div className="flex items-center">
              <span className="font-semibold text-gray-700 dark:text-gray-300 w-24">Priority:</span>
              <span
                className={`px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${
                  ticket[0].priority === "high"
                    ? "bg-red-100 text-red-800 dark:bg-red-700 dark:text-red-100"
                    : ticket[0].priority === "medium"
                    ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-700 dark:text-yellow-100"
                    : "bg-green-100 text-green-800 dark:bg-green-700 dark:text-green-100"
                }`}
              >
                {ticket[0].priority}
              </span>
            </div>

            {/* Status Badge */}
            <div className="flex items-center">
              <span className="font-semibold text-gray-700 dark:text-gray-300 w-24">Status:</span>
              <span
                className={`px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${
                  ticket[0].status === "open"
                    ? "bg-green-100 text-green-800 dark:bg-green-700 dark:text-green-100"
                    : ticket[0].status === "in-progress"
                    ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-700 dark:text-yellow-100"
                    : "bg-blue-100 text-blue-800 dark:bg-blue-700 dark:text-blue-100"
                }`}
              >
                {ticket[0].status}
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
            <p className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Description:</p>
            <p className="text-gray-800 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
              {ticket[0].description}
            </p>
          </div>
        </div>
      </div>
    </div>

  );
};

export default View;
