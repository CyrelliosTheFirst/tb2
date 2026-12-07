import React, { useState, useEffect } from "react";
import api from "../../lib/axios";

function StringList() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api
      .get("/images")
      .then((response) => {
        // Assumes response.data is an array of strings, e.g., ["Apple", "Banana", "Cherry"]
        setItems(response.data);
      })
      .catch((error) => {
        console.error("Error fetching images:", error);
      });
  }, []);

  return (
    <div>
      {items.map((str, index) => (
        <div key={index}>{str}</div>
      ))}
    </div>
  );
}

export default StringList;