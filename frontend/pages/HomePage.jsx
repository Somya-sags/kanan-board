import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function HomePage() {

  const [showModal, setShowModal] = useState(false);
  const [boardName, setBoardName] = useState("");

  const [boards, setBoards] = useState([]);
  const navigate = useNavigate();

  const fetchBoards = async () => {

  try {

    const token = localStorage.getItem("token");

    const res = await axios.get(
      "http://localhost:5000/boards",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setBoards(res.data);

  } catch (error) {

    console.log(error);

  }
};


  const handleCreateBoard = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:5000/boards",
        {
          name: boardName,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Board Created Successfully");
      fetchBoards();

      setBoardName("");
      setShowModal(false);

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Failed to create board"
      );

    }
  };

  useEffect(() => {
  fetchBoards();
}, []);
  return (
    <div className="min-h-screen bg-gray-100 flex">

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-y-auto">
        {/* Top Navbar */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">
              Welcome Back
            </h2>

            <p className="text-gray-500 mt-1">
              Manage your boards and collaborate in real-time.
            </p>
          </div>

          <button 
          onClick={() => setShowModal(true)}
          className="bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-600 transition font-medium shadow-md">
            + Create New Board
          </button>
        </div>

        

        {/* Boards Section */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-2xl font-bold text-gray-800">
              Your Boards
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {boards.map((board) => (
              <div
                key={board.id}
                className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition duration-300 cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="text-xl font-bold text-gray-800">
                      {board.name}
                    </h4>
                  </div>

                  <div className="w-3 h-3 rounded-full bg-green-500 mt-2"></div>
                </div>

                <div className="flex items-center justify-between mt-6">
                  <button 
                  onClick={() => navigate(`/board/${board._id}`)}
                  className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition text-sm font-medium">
                    Open Board
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {
        showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

            <div className="bg-white w-[90%] max-w-md rounded-2xl p-6 shadow-xl">

              <h2 className="text-2xl font-bold mb-5 text-gray-800">
                Create New Board
              </h2>

              {/* Input */}
              <input
                type="text"
                placeholder="Enter board name"
                value={boardName}
                onChange={(e) => setBoardName(e.target.value)}
                className="w-full border border-gray-300 rounded-xl p-3 mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              {/* Buttons */}
              <div className="flex justify-end gap-3">

                <button
                  onClick={() => {
                    setShowModal(false);
                    setBoardName("");
                  }}
                  className="px-5 py-2 rounded-xl bg-gray-200 hover:bg-gray-300 transition"
                >
                  Cancel
                </button>

                <button
                  onClick={handleCreateBoard}
                  className="px-5 py-2 rounded-xl bg-blue-500 text-white hover:bg-blue-600 transition"
                >
                  Create
                </button>

              </div>

            </div>

          </div>
        )
      }
    </div>
  );
}
