import React, { useState } from "react";
import { useTicket } from "./TicketProvider";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye } from "@fortawesome/free-solid-svg-icons";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { faComment } from "@fortawesome/free-solid-svg-icons";
import { IoMdSearch } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import { faTicketSimple } from "@fortawesome/free-solid-svg-icons";
import { faBoxOpen } from "@fortawesome/free-solid-svg-icons";
import { faBarsProgress } from "@fortawesome/free-solid-svg-icons";
import { faClipboardList } from "@fortawesome/free-solid-svg-icons";
import { faGaugeHigh } from "@fortawesome/free-solid-svg-icons";

const Dashbord = () => {
  const { tickets, deleteTicket, updateStatus, AddComments } = useTicket();
  const navigate = useNavigate();
  const [Input, setInput] = useState("");
  const [priority, setpriority] = useState("priority");
  const [status, setStatus] = useState("all");
  const [Addcomment, setAddcomment] = useState("");
  const [commentsVisible, setCommentsVisible] = useState(false);
  const [currentTicketId, setCurrentTicketId] = useState(null);

  const selectedTicket = tickets.find((t) => t.id === currentTicketId);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (Addcomment.trim() === "") return;
    AddComments(selectedTicket.id, Addcomment.trim());
    setAddcomment("");
  };

  const filteredTickets = tickets.filter((ticket) => {
    const matchesStatus = status === "all" || ticket.status === status;
    const matchesPriority =
      priority === "priority" || ticket.priority === priority;
    const matchesSearch =
      Input.trim() === "" ||
      ticket.title.toLowerCase().includes(Input.toLowerCase());

    return matchesStatus && matchesPriority && matchesSearch;
  });

  const totalTickets = tickets.length;
  const openTickets = tickets.filter(
    (ticket) => ticket.status === "open"
  ).length;
  const inProgressTickets = tickets.filter(
    (ticket) => ticket.status === "in-progress"
  ).length;
  const resolvedTickets = tickets.filter(
    (ticket) => ticket.status === "resolved"
  ).length;

  const highPriority = tickets.filter(
    (ticket) => ticket.priority === "high"
  ).length;

  const mediumPriority = tickets.filter(
    (ticket) => ticket.priority === "medium"
  ).length;

  const lowPriority = tickets.filter(
    (ticket) => ticket.priority === "low"
  ).length;

  return (
    <>
      <div className="w-full p-4 my-2 bg-gray-500 rounded-md">
        <div className="flex flex-col lg:flex-row gap-6 w-full">
          <div className="flex-1 bg-gray-300 rounded-md p-4">
            <div className="mb-4">
              <h3 className="text-lg font-medium">Statistics (Of Status)</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="flex flex-col items-center justify-center bg-gradient-to-r from-[#d1e2f7] to-[#ffffff] rounded-md p-6 gap-4">
                <FontAwesomeIcon
                  icon={faTicketSimple}
                  className="bg-blue-300 rounded-full p-3 text-blue-800 text-xl"
                />
                <p className="text-2xl font-bold text-gray-800">
                  {totalTickets}
                </p>
                <div className="flex items-center justify-center gap-2 bg-blue-300 rounded-md px-3 py-1">
                  <div className="rounded-full w-2 h-2 bg-blue-900"></div>
                  <p className="text-sm font-medium">All Tickets</p>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center bg-gradient-to-r from-[#d1e2f7] to-[#ffffff] rounded-md p-6 gap-4">
                <FontAwesomeIcon
                  icon={faBoxOpen}
                  className="bg-red-400 rounded-full p-3 text-red-800 text-xl"
                />
                <p className="text-2xl font-bold text-gray-800">
                  {openTickets}
                </p>
                <div className="flex items-center justify-center gap-2 bg-red-400 rounded-md px-3 py-1">
                  <div className="rounded-full w-2 h-2 bg-red-900"></div>
                  <p className="text-sm font-medium">Open</p>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center bg-gradient-to-r from-[#d1e2f7] to-[#ffffff] rounded-md p-6 gap-4">
                <FontAwesomeIcon
                  icon={faBarsProgress}
                  className="bg-yellow-200 rounded-full p-3 text-yellow-800 text-xl"
                />
                <p className="text-2xl font-bold text-gray-800">
                  {inProgressTickets}
                </p>
                <div className="flex items-center justify-center gap-2 bg-yellow-200 rounded-md px-3 py-1">
                  <div className="rounded-full w-2 h-2 bg-yellow-600"></div>
                  <p className="text-sm font-medium">In Progress</p>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center bg-gradient-to-r from-[#d1e2f7] to-[#ffffff] rounded-md p-6 gap-4">
                <FontAwesomeIcon
                  icon={faClipboardList}
                  className="bg-green-300 rounded-full p-3 text-green-800 text-xl"
                />
                <p className="text-2xl font-bold text-gray-800">
                  {resolvedTickets}
                </p>
                <div className="flex items-center justify-center gap-2 bg-green-300 rounded-md px-3 py-1">
                  <div className="rounded-full w-2 h-2 bg-green-800"></div>
                  <p className="text-sm font-medium">Resolved</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 bg-gray-300 rounded-md p-4">
            <div className="mb-4">
              <h3 className="text-lg font-medium">Statistics (Priority)</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-4">
              <div className="flex flex-col items-center justify-center bg-gradient-to-r from-[#d1e2f7] to-[#ffffff] rounded-md p-6 gap-4">
                <FontAwesomeIcon
                  icon={faGaugeHigh}
                  className="bg-red-400 rounded-full p-3 text-red-800 text-xl"
                />

                <p className="text-2xl font-bold text-gray-800">
                  {highPriority}
                </p>
                <div className="flex items-center justify-center gap-2 bg-red-400 rounded-md px-3 py-1">
                  <div className="rounded-full w-2 h-2 bg-red-900"></div>
                  <p className="text-sm font-medium">High</p>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center bg-gradient-to-r from-[#d1e2f7] to-[#ffffff] rounded-md p-6 gap-4">
                <FontAwesomeIcon
                  icon={faBarsProgress}
                  className="bg-yellow-200 rounded-full p-3 text-yellow-800 text-xl"
                />
                <p className="text-2xl font-bold text-gray-800">
                  {mediumPriority}
                </p>
                <div className="flex items-center justify-center gap-2 bg-yellow-200 rounded-md px-3 py-1">
                  <div className="rounded-full w-2 h-2 bg-yellow-600"></div>
                  <p className="text-sm font-medium">Medium</p>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center bg-gradient-to-r from-[#d1e2f7] to-[#ffffff] rounded-md p-6 gap-4">
                <FontAwesomeIcon
                  icon={faClipboardList}
                  className="bg-green-300 rounded-full p-3 text-green-800 text-xl"
                />
                <p className="text-2xl font-bold text-gray-800">
                  {lowPriority}
                </p>
                <div className="flex items-center justify-center gap-2 bg-green-300 rounded-md px-3 py-1">
                  <div className="rounded-full w-2 h-2 bg-green-800"></div>
                  <p className="text-sm font-medium">Low</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex w-full flex-col gap-2 py-6 mx-auto">
        <div className="w-full flex  md:flex-row items-center justify-center gap-2 md:gap-4 py-4 px-2">
          <div className="w-full md:w-1/4 flex justify-center">
            <div className="relative w-full max-w-md">
              <IoMdSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search here by title..."
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={Input}
                onChange={(e) => setInput(e.target.value)}
              />
            </div>
          </div>

          <div className="w-full md:w-auto flex justify-center">
            <select
              name="status"
              id="status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full md:w-auto px-6 py-2 rounded-md text-black border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="status" disabled selected>
                Status
              </option>
              <option value="all">All</option>
              <option value="open">Open</option>
              <option value="in-progress">In-progress</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>

          <div className="w-full md:w-auto flex justify-center">
            <select
              name="priority"
              id="priority"
              value={priority}
              onChange={(e) => setpriority(e.target.value)}
              className="w-full md:w-auto px-6 py-2 rounded-md text-black border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="priority">Priority</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>

        <div className="relative overflow-x-auto shadow-md sm:rounded-lg px-4">
          {filteredTickets.length === 0 ? (
            <caption className="text-2xl flex items-center justify-center font-roboto text-blue-700">
              There is no Ticket in this filter....
            </caption>
          ) : (
            <table className="w-full text-sm text-center text-gray-700 dark:text-gray-300">
              <thead className="text-xs text-gray-700 uppercase bg-gray-100 dark:bg-gray-700 dark:text-gray-300">
                <tr>
                  <th className="px-2 py-4">SL</th>
                  <th className="px-2 py-4">ID</th>
                  <th className="px-2 py-4">Title</th>
                  <th className="px-2 py-4">Priority</th>
                  <th className="px-2 py-4">Status</th>
                  <th className="px-2 py-4">Created Date</th>
                  <th className="px-2 py-4">Actions</th>
                </tr>
              </thead>

              {filteredTickets.map((ticket, index) => {
                return (
                  <tbody key={ticket.id}>
                    <tr className="bg-white border-b border-gray-200 hover:bg-gray-50 
                       dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
                      {/* SL */}
                      <td className="px-2 py-4 text-gray-900 dark:text-gray-100 text-lg font-roboto">
                        {index + 1}
                      </td>

                      {/* ID */}
                      <td className="px-2 py-4 text-sm text-gray-900 dark:text-gray-100 font-roboto">
                        {ticket.id}
                      </td>

                      {/* Title */}
                      <td className="px-2 py-4 text-sm text-left text-gray-900 dark:text-white font-medium">
                        {ticket.title}
                      </td>

                      {/* Priority */}
                      <td className="px-2 py-4 text-md text-gray-900 dark:text-gray-100 font-roboto">
                        {ticket.priority}
                      </td>

                      {/* Status Dropdown */}
                      <td className="px-2 py-4 text-sm font-roboto">
                        <select
                          defaultValue={ticket.status}
                          onChange={(e) => updateStatus(e.target.value, ticket.id)}
                          className="p-2 py-1 text-xs text-gray-900 border border-gray-300 rounded 
                         focus:ring-1 focus:ring-blue-500 
                         dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:focus:ring-blue-500"
                        >
                          <option value="open">Open</option>
                          <option value="in-progress">In Progress</option>
                          <option value="resolved">Resolved</option>
                        </select>
                      </td>

                      {/* Created Date */}
                      <td className="px-2 py-2 text-sm text-gray-900 dark:text-gray-100 font-roboto">
                        {ticket.createDate}
                      </td>

                      {/* Actions */}
                      <td className="px-2 py-2 text-sm">
                        <div className="flex gap-2 justify-center items-center">
                          {/* VIEW BUTTON */}
                          <div className="relative group">
                            <Link
                              to={`/view/${ticket.id}`}
                              className="flex items-center justify-center w-8 h-8 bg-blue-800 hover:bg-blue-900 text-white rounded text-xs transition-colors"
                            >
                              <FontAwesomeIcon icon={faEye} className="text-white" />
                            </Link>
                            {/* Tooltip */}
                            <span className="absolute -top-8 left-1/2 -translate-x-1/2 
                       opacity-0 group-hover:opacity-100 
                       transition-all duration-200 
                       bg-gray-900 text-white text-[10px] 
                       px-2 py-1 rounded whitespace-nowrap 
                       pointer-events-none
                       dark:bg-gray-700">
                              View
                            </span>
                          </div>

                          {/* DELETE BUTTON */}
                          <div className="relative group">
                            <button
                              onClick={() => deleteTicket(ticket)}
                              className="flex items-center justify-center w-8 h-8 bg-red-600 hover:bg-red-700 text-white rounded text-xs transition-colors"
                            >
                              <FontAwesomeIcon icon={faTrash} />
                            </button>
                            <span className="absolute -top-8 left-1/2 -translate-x-1/2
                       opacity-0 group-hover:opacity-100
                       transition-all duration-200
                       bg-gray-900 text-white text-[10px]
                       px-2 py-1 rounded whitespace-nowrap
                       pointer-events-none
                       dark:bg-gray-700">
                              Delete
                            </span>
                          </div>

                          {/* COMMENT BUTTON */}
                          <div className="relative group">
                            <button
                              onClick={() => {
                                setCurrentTicketId(ticket.id);
                                setCommentsVisible(true);
                              }}
                              className="flex items-center justify-center w-8 h-8 bg-yellow-400 hover:bg-yellow-500 text-white rounded text-xs transition-colors"
                            >
                              <FontAwesomeIcon icon={faComment} />
                            </button>
                            <span className="absolute -top-8 left-1/2 -translate-x-1/2
                       opacity-0 group-hover:opacity-100
                       transition-all duration-200
                       bg-gray-900 text-white text-[10px]
                       px-2 py-1 rounded whitespace-nowrap
                       pointer-events-none
                       dark:bg-gray-700">
                              Add Comment
                            </span>
                          </div>
                        </div>
                      </td>

                    </tr>

                    {/* COMMENT DRAWER */}
                    <div
                      id="drawer-form"
                      className={`fixed top-0 right-0 z-40 h-full w-72 p-4 
                      bg-white dark:bg-gray-800 shadow-xl rounded-l-lg 
                      transition-transform duration-300 ${currentTicketId === ticket.id && commentsVisible
                          ? "translate-x-0"
                          : "translate-x-full"
                        }`}
                    >
                      <div className="relative h-full flex flex-col">
                        <div>
                          <h5
                            id="drawer-form-label"
                            className="text-sm font-semibold text-gray-600 uppercase mt-4 tracking-wide dark:text-gray-300"
                          >
                            Add Comments
                          </h5>

                          <button
                            onClick={() => {
                              setCommentsVisible(false);
                              setCurrentTicketId(null);
                            }}
                            type="button"
                            className="absolute top-3 left-3 p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 dark:text-white"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>

                          {/* Ticket Title Box */}
                          <div className="mb-4 text-sm text-gray-700 mt-20 dark:text-gray-300 
                              bg-gray-50 dark:bg-gray-700 p-3 rounded-lg border border-gray-200 dark:border-gray-600">
                            <span className="font-semibold">Title:</span>{" "}
                            <span className="italic font-bold text-gray-900 dark:text-white text-lg break-words">
                              {ticket.title}
                            </span>
                          </div>
                        </div>

                        {/* Add Comment Form */}
                        <form onSubmit={handleSubmit} className="space-y-3">
                          <textarea
                            rows="3"
                            className="w-full text-xs p-3 rounded-lg border border-gray-300 
                           dark:bg-gray-700 dark:border-gray-600 dark:text-white 
                           focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-600"
                            placeholder="Write your comment..."
                            value={Addcomment}
                            onChange={(e) => setAddcomment(e.target.value)}
                          ></textarea>

                          <button
                            type="submit"
                            className="w-full bg-blue-700 hover:bg-blue-800 text-white py-2 rounded-lg text-sm font-medium 
                           focus:ring-2 focus:ring-blue-300 dark:focus:ring-blue-900"
                          >
                            Add Comment
                          </button>
                        </form>

                        {/* ALL COMMENTS */}
                        {selectedTicket?.comments?.length > 0 && (
                          <div className="mt-4 flex-1 flex flex-col">
                            <div className="font-semibold text-gray-700 dark:text-gray-300 mb-3 text-sm">
                              Comments:
                            </div>

                            <ul className="space-y-3 max-h-60 overflow-y-auto pr-2
     scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 
     dark:scrollbar-thumb-gray-600 dark:scrollbar-track-gray-800">
                              {selectedTicket.comments.map((comment, index) => (
                                <li
                                  key={index}
                                  className="bg-gray-100 dark:bg-gray-700 p-3 rounded-lg 
           shadow-sm border border-gray-200 dark:border-gray-600"
                                >
                                  <p className="text-sm text-gray-700 dark:text-gray-300 break-words leading-relaxed mb-2">
                                    {comment.text}
                                  </p>
                                  <div className="flex justify-end">
                                    <span className="text-[10px] text-gray-500 dark:text-gray-400">
                                      {comment.createDate}
                                    </span>
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  </tbody>
                );
              })}
            </table>

          )}
        </div>
      </div>
    </>
  );
};

export default Dashbord;
