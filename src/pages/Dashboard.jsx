import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";

import { db } from "../firebase";
import StudentTable from "../components/StudentTable";

const Dashboard = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    getStudents();
  }, []);

  const getStudents = async () => {
    try {
      const querySnapshot = await getDocs(
        collection(db, "students")
      );

      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setStudents(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container mt-5">
      <h1 className="mb-4 text-center">
        Teacher Dashboard
      </h1>

      <StudentTable
        students={students}
        getStudents={getStudents}
      />
    </div>
  );
};

export default Dashboard;