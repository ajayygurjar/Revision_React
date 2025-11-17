import { useState } from "react";

export const Form = () => {
  const [data, setData] = useState({
    name: "",
    description: "",
  });

  const changeHandler = (e) => {
    const { name, value } = e.target;

    setData((prev) => ({ ...prev, [name]: value }));
  };

  const submitHandler = (e) => {
    e.preventDefault();
    console.log(data);
  };

  return (
    <>
      <form onSubmit={submitHandler}>
        <label>
          Name:
          <input
            type="text"
            name="name"
            value={data.name}
            onChange={changeHandler}
          />
        </label>

        <label>
          Description:
          <input
            type="text"
            name="description"
            value={data.description}
            onChange={changeHandler}
          />
        </label>

        <button type="submit">Submit</button>
      </form>
    </>
  );
};
