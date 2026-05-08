import BoardModel from "../models/BoardModel.js";
import ListModel from "../models/ListModel.js";
import TaskModel from "../models/TaskModel.js";

export const createBoard = async (req, res) => {

  try {

    const { name } = req.body;

    
    if (!name || name.trim() === "") {
      return res.status(400).json({
        message: "Board name is required",
      });
    }

  
    const board = await BoardModel.create({
      name,
      owner: req.user.id,
    });

    await ListModel.insertMany([
      {
        board: board._id,
        title: "Todo",
        position: 0,
      },
      {
        board: board._id,
        title: "In Progress",
        position: 1,
      },
      {
        board: board._id,
        title: "Done",
        position: 2,
      },
    ]);

    return res.status(201).json({
      message: "Board created successfully",
      board,
    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({
      message: "Server Error",
    });

  }
};

export const getBoards = async (req, res) => {

  try {

    const boards = await BoardModel.find({
      owner: req.user.id,
    }).sort({ createdAt: -1 });

    return res.status(200).json(boards);

  } catch (error) {

    console.log(error);

    return res.status(500).json({
      message: "Server Error",
    });

  }
};

export const getBoardDetails = async (req, res) => {

  try {

    const { boardId } = req.params;

    const lists = await ListModel.find({
      board: boardId,
    }).sort({ position: 1 });

    const tasks = await TaskModel.find()
      .populate("list");

    res.json({
      lists,
      tasks,
    });

  } catch (error) {

    res.status(500).json({
      message: "Server Error",
    });
  }
};