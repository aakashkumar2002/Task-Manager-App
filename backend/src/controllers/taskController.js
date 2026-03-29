import Task from "../models/Task.js";

export const createTask = async (req,res) =>{
    try{
        const {title, description, status, priority} = req.body;
        const task = await Task.create({
            title,
            description,
            status,
            priority,
            createdBy: req.user._id
        });

        res.status(201).json({
            message: "Task created successfully",
            task
        });
    }catch(err){
        res.status(500).json({
            message: err.message
        });
    }
};

export const getTasks = async (req,res) =>{
    try{
        let tasks;
        if(req.user.role === "admin"){
            tasks = await Task.find().populate("createdBy", "name email");
        }else{
            tasks = await Task.find({createdBy: req.user._id});
        }

        res.status(200).json(tasks);
    }catch(err){
        res.status(500).json({
            message: err.message
        });
    }
};


export const updateTask = async (req, res) =>{
    try{
        const task = await Task.findById(req.params.id);

        if(!task){
            return res.status(404).json({
                message: "Task not found"
            });
        }

        if(
            task.createdBy.toString() !== req.user._id.toString() && req.user.role !== "admin"
        ){
            return res.status(403).json({
                message: "not authorised"
            });
        }

        const updateTask = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true
            }
        );

        res.status(200).json(updateTask);
    } catch(err){
        res.status(500).json({
            message: err.message
        });
    }
};

export const deleteTask = async (req, res) =>{
    try {
        const task = await Task.findById(req.params.id);

        if(!task){
            return res.status(404).json({
                message: "Task not found"
            });
        }

        if(
            task.createdBy.toString() !== req.user._id.toString() && req.user.role !== "admin"
        ){
            return res.status(403).json({
                message: "Not authorized"
            });
        }

        await task.deleteOne();
        res.status(200).json({
            message: "Task deleted successfully"
        });
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};