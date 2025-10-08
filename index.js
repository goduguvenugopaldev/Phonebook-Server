const express = require("express");
const mongoose = require("mongoose");
const app = express();
const cors = require("cors");
const Contact = require("./Contact");

const PORT = 8000;

// middlewares
app.use(express.json());
app.use(cors("*"));

// db uri string
const url =
  "mongodb+srv://venugopalgodugu:phonebook35@cluster0.gh9osiy.mongodb.net/phonebook?retryWrites=true&w=majority&appName=Cluster0";

// connecting to database
mongoose
  .connect(url)
  .then(() => {
    console.log("connected database");
  })
  .catch((error) => {
    console.error("Error while connecting database :", error);
  });

// Root route (health check)
app.get("/", async (req, res) => {
  res.send(`
        <div style="
        display: flex;
        justify-content: center;
        align-items: center;
        height: 90vh;
        font-family: Arial, sans-serif;
      font-size: 24px;
      padding: "15px"
      ">
      Hello Phone Book Server is running, don't worry — call me 😊
      </div>
      `);
});

//  CRUD routes

// POST route — Save contact
app.post("/api/save/contact", async (req, res) => {
  try {
    const { fullName, phoneNumber } = req.body;

    // check if number already added
    const isExist = await Contact.findOne({ phoneNumber });
    if (isExist) {
      return res.status(400).json({ message: "Number already saved" });
    }

    // create new contact object
    const saveNewContact = new Contact({
      fullName,
      phoneNumber,
    });

    // saving in db
    await saveNewContact.save();
    return res.status(201).json({ message: "Number saved successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

// GET route — Fetch all contacts
app.get("/api/all/contacts", async (req, res) => {
  try {
    const contacts = await Contact.find();
    return res.status(200).json(contacts);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

// PUT route — Update contact by phone number
app.put("/api/update/contact/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updateContact = req.body;

    const updated = await Contact.findByIdAndUpdate(id, updateContact, {
      new: true,
    });

    if (!updated) {
      return res.status(404).json({ message: "Contact not found" });
    }

    return res.status(200).json({ message: "Contact updated successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

// ✅ DELETE route — Delete contact by phone number
app.delete("/api/delete/contact/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Contact.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: "Contact not found" });
    }
    return res.status(200).json({ message: "Contact deleted successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

// server listening function
app.listen(PORT, () => {
  console.log("server running on port number : 8000");
});
