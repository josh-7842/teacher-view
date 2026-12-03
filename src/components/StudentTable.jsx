import React from "react";
import { Link } from "react-router-dom";
import { deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase";

const StudentTable = ({ students, getStudents }) => {
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      await deleteDoc(doc(db, "students", id));
      alert("Student deleted successfully");
      getStudents();
    } catch (error) {
      console.error(error);
      alert("Delete failed");
    }
  };

  return (
    <table className="table ">
      <thead className="table-dark">
        <tr>
          <th>Name</th>
          <th>Age</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {students.length > 0 ? (
          students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.age}</td>
              <td>{student.email}</td>
              <td>{student.phone}</td>

              <td>
                <div className="d-flex gap-2">
                  <Link
                    to={`/edit/${student.id}`}
                    className="btn btn-warning btn-sm"
                  >
                    Edit
                  </Link>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(student.id)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            {/* Fixed colSpan from 7 to match the 5 columns above */}
            <td colSpan="5" className="text-center">
              No Students Found
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
};

export default StudentTable;