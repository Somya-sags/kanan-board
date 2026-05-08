import TaskModel from "../models/TaskModel.js";

export const createTask = async (req, res) => {

  try {

    const { listId, title } = req.body;

    if (!title || !listId) {
      return res.status(400).json({
        message: "Missing fields",
      });
    }

    const taskCount = await TaskModel.countDocuments({
      list: listId,
    });

    const task = await TaskModel.create({
      list: listId,
      title,
      position: taskCount,
    });

    res.status(201).json(task);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message,
      error,
    });

  }
};