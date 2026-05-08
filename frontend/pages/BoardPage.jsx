import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const BoardPage = () => {

  const { boardId } = useParams();

  const [lists, setLists] = useState([]);
  const [tasks, setTasks] = useState([]);

  const [taskInputs, setTaskInputs] = useState({});

  // Fetch Board Data
  const fetchBoardData = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await axios.get(
        `http://localhost:5000/boards/${boardId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setLists(res.data.lists);
      setTasks(res.data.tasks);

    } catch (error) {

      console.log(error);

    }
  };

  useEffect(() => {
    fetchBoardData();
  }, []);

  // Add Task
  const handleAddTask = async (listId) => {

    try {

      const title = taskInputs[listId];

      if (!title || title.trim() === "") {
        return alert("Task title required");
      }

      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/tasks",
        {
          listId,
          title,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Clear input
      setTaskInputs((prev) => ({
        ...prev,
        [listId]: "",
      }));

      // Refresh instantly
      fetchBoardData();

    } catch (error) {

      console.log(error);

    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Board Title */}
      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        Project Board
      </h1>

      {/* Lists Container */}
      <div className="flex gap-6 overflow-x-auto">

        {lists.map((list) => {

          // Tasks belonging to current list
          const listTasks = tasks.filter(
            (task) => task.list._id === list._id
          );

          return (

            <div
              key={list._id}
              className="bg-white min-w-[320px] rounded-2xl shadow-md p-5"
            >

              {/* List Title */}
              <h2 className="text-xl font-bold text-gray-800 mb-5">
                {list.title}
              </h2>

              {/* Tasks */}
              <div className="space-y-4 mb-5">

                {listTasks.map((task) => (

                  <div
                    key={task._id}
                    className="bg-blue-50 border border-blue-100 p-4 rounded-xl"
                  >

                    <h3 className="font-semibold text-gray-800">
                      {task.title}
                    </h3>

                    {
                      task.description && (
                        <p className="text-sm text-gray-500 mt-1">
                          {task.description}
                        </p>
                      )
                    }

                  </div>

                ))}

              </div>

              {/* Add Task Section */}
              <div className="space-y-3">

                <input
                  type="text"
                  placeholder="Enter task title"
                  value={taskInputs[list._id] || ""}
                  onChange={(e) =>
                    setTaskInputs((prev) => ({
                      ...prev,
                      [list._id]: e.target.value,
                    }))
                  }
                  className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <button
                  onClick={() => handleAddTask(list._id)}
                  className="w-full bg-blue-500 text-white py-3 rounded-xl hover:bg-blue-600 transition"
                >
                  + Add Task
                </button>

              </div>

            </div>
          );
        })}

      </div>

    </div>
  );
};

export default BoardPage;