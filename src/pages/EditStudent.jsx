import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom"; // Added useNavigate
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";

const EditStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate(); // Initialize navigate

  const [student, setStudent] = useState({
    name: "",
    age: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    fetchStudent();
  }, [id]); 

  const fetchStudent = async () => {
    try {
      const docRef = doc(db, "students", id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setStudent(docSnap.data());
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateDoc(doc(db, "students", id), student);
      alert("Student updated successfully");
      navigate("/"); 
    } catch (error) {
      console.error(error);
      alert("Update failed");
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Edit Student</h2>

      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-3"
          placeholder="Name"
          value={student.name}
          onChange={(e) =>
            setStudent({ ...student, name: e.target.value })
          }
        />

        <input
          className="form-control mb-3"
          placeholder="Age"
          type="number"
          value={student.age}
          onChange={(e) =>
            setStudent({ ...student, age: e.target.value })
          }
        />

        <input
          className="form-control mb-3"
          placeholder="Email"
          type="email"
          value={student.email}
          onChange={(e) =>
            setStudent({ ...student, email: e.target.value })
          }
        />

        <input
          className="form-control mb-3"
          placeholder="Phone"
          value={student.phone}
          onChange={(e) =>
            setStudent({ ...student, phone: e.target.value })
          }
        />

        <button className="btn btn-success" type="submit">
          Update Student
        </button>
      </form>
    </div>
  );
};

export default EditStudent;