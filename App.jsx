import Header from "./components/Header";
import Footer from "./components/Footer";
import StudentCard from "./components/StudentCard";

function App() {

  return (
    <>

      <Header />

      <h2>Student Details</h2>

      <StudentCard
        name="Arun"
        rollno="101"
        department="BCA"
        year="2nd Year"
      />

      <StudentCard
        name="Priya"
        rollno="102"
        department="B.Sc CS"
        year="3rd Year"
      />

      <StudentCard
        name="Meena"
        rollno="103"
        department="BCA"
        year="1st Year"
      />

      <Footer />

    </>
  );
}

export default App;

export default App;
