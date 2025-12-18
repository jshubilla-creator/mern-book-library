import React, { useState } from "react";
import axios from "axios";

export default function BookForm({ reload }) {
  const [book, setBook] = useState({ title: "", author: "", year: "", genre: "" });

  const updateInput = e => setBook({ ...book, [e.target.name]: e.target.value });

  const saveBook = async e => {
    e.preventDefault();
    await axios.post("http://localhost:5000/books", book);
    reload();
  };

  return (
    <form onSubmit={saveBook} className="p-2">
      <input name="title" placeholder="Book Title" onChange={updateInput} required className="border p-1 m-1"/>
      <input name="author" placeholder="Author" onChange={updateInput} required className="border p-1 m-1"/>
      <input name="year" type="number" placeholder="Year" onChange={updateInput} required className="border p-1 m-1"/>
      <input name="genre" placeholder="Genre" onChange={updateInput} required className="border p-1 m-1"/>
      <button className="bg-green-600 text-white p-1 rounded">Add Book</button>
    </form>
  );
}