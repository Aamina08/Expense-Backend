const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
mongoose.connect(
  "mongodb+srv://aaminaakbar41_db_user:FOUbgVfnqbrRG5nq@cluster0.rsts8h2.mongodb.net/expense-tracker?retryWrites=true&w=majority&appName=Cluster0",
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  }
)

  .then(() => console.log("MongoDB Atlas connected"))
  .catch(err => console.log("MongoDB connection error",err));

const expenseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  amount: { type: Number, required: true },
});

const Expense = mongoose.model("Expense", expenseSchema);

// Add expense
app.post("/addExpense", async (req, res) => {
  try {
    const newExpense = new Expense(req.body);
    await newExpense.save();
    res.status(201).json({ message: "Expense added", expense: newExpense });
  } catch (error) {
    res.status(500).json({ error: "Error in adding expense" });
  }
});

// Get all expenses
app.get("/getExpense", async (req, res) => {
  try {
    const expenses = await Expense.find();
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ error: "Error in fetching expenses" });
  }
});

app.delete('/deleteExpense',deleteExpense);
async function deleteExpense(req,res){
  try{
    const {id} = req.body;
    await Expense.findByIdAndDelete(id);
    res.send("Expense deleted");

  }
  catch(error){
    res.status(500).send("Error in delete expense");
  }
}

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
