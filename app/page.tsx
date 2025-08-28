
import { getStudents, updateStudent, deleteStudent, createStudent } from "./actions/studentActions";
import StudentList from "./component/StudentList";
import Header from "./component/Header";
import Footer from "./component/Footer";


export default async function Home() {
  const students = await getStudents();
  return (
    <div>
      <Header />
      <StudentList students={students} />
      <Footer />
    </div>
  );
}
