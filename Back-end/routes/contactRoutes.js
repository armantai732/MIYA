
import express from "express";

import {
  createContact,
  getAllContacts,
  getSingleContact,
  deleteContact,
} from "../controller/contactController.js";

const router = express.Router();

// Create contact
router.post("/", createContact);

// Get all contacts
router.get("/", getAllContacts);

// Get single contact
router.get("/:id", getSingleContact);

// Delete contact
router.delete("/:id", deleteContact);

export default router;
