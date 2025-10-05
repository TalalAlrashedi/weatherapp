"use client";

import React from "react";
import { useEffect, useState } from "react";

// const response = fetch("https://jsonplaceholder.typicode.com/todos/1")
//   .then((res) => res.json())
//   .then((data) => data);

// console.log(response);

const PostsFetcging = () => {
  const [title, setTitle] = useState([]);

  const fetchData = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos/"
      );
      const data = await response.json();

      const titles = data.map((title) => title.title);

      titles.forEach((t, index) => {
        setTimeout(() => {
          setTitle((prev) => [...prev, t]);
        }, index * 1000);
      });
    } catch (error) {
      console.log("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <div>
        {title.length > 0 ? (
          title.map((t, index) => <h4 key={index}>{t} </h4>)
        ) : (
          <span> Loading....</span>
        )}
      </div>
    </div>
  );
};

export default PostsFetcging;
