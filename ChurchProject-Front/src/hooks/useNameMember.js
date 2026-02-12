import { useEffect, useState } from "react";
import axios from "axios";

export const useNameMember = (id) => {
  const [name, setName] = useState("");

  useEffect(() => {
    if (!id) return;

    axios
      .get(`http://localhost:4000/api/member/${id}`)
      .then(res => {
        const { name, lastName } = res.data;
        setName(`${name} ${lastName}`);
      })
      .catch(err => console.error(err));
  }, [id]);

  return name;
};
