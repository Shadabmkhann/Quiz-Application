import mongoose from 'mongoose'

export const connectDB = async()=>{
    await mongoose.connect('mongodb+srv://shadabkhan813042_db_user:quizapp12@cluster0.nq6iisy.mongodb.net/QuizApp')
    .then(()=>{console.log('DB CONNECTED');
    })
}