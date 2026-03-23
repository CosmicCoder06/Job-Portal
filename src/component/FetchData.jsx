import React, { useState, useEffect } from 'react';
import axios from 'axios';
export default function FetchData() {
  const [data, setData] = useState([]);

  useEffect(() => {

//     fetch("https://jsonfakery.com/jobs")
//       .then(res => res.json())
//       .then(data => setData(data))
//       .catch(err => console.log(err));

axios.get("https://jsonfakery.com/jobs")
.then(res => setData(res.data))
.catch(err => console.log(err))
}, []);

  return (
    <div>
      <h2>All jobs</h2>
    </div>
  );
}