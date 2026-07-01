import { useState } from "react";
import InputField from "./InputField";
import SelectField from "./SelectField";
import Button from "./Button";

const fields = [
  {
    label: "Participant Name",
    name: "name",
    type: "text",
  },
  {
    label: "Age",
    name: "age",
    type: "number",
  },
  {
    label: "Email",
    name: "email",
    type: "email",
  },
  {
    label: "Phone Number",
    name: "phone",
    type: "tel",
  },
];

function Form() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: "",
    phone: "",
    category: "",
    artworkTitle: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Registration Successful!");
  };

  return (
    <form onSubmit={handleSubmit}>
      {fields.map((field) => (
        <InputField
          key={field.name}
          {...field}
          value={formData[field.name]}
          onChange={handleChange}
          required
        />
      ))}

      <InputField
        label="Artwork Title"
        name="artworkTitle"
        value={formData.artworkTitle}
        onChange={handleChange}
        placeholder="Enter artwork title"
        required
      />

      <SelectField
        label="Contest Category"
        name="category"
        value={formData.category}
        onChange={handleChange}
        options={[
          "Painting",
          "Sketching",
          "Digital Art",
          "Watercolor",
          "Mixed Media",
        ]}
        required
      />

      <Button>Submit Entry</Button>
    </form>
  );
}

export default Form;