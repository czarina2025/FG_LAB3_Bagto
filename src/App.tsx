import { useState } from 'react';
import Header from './header';
import Student from './Student';
import Button from './Button';
import Footer from './Footer';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Header />
      <h3>Total Students: {count}</h3>
      <Button lable="Add Student" onClick={() => setCount(count + 1)} />
      <Button lable="Remove Student" onClick={() => setCount(count > 0 ? count - 1 : 0)} />
      
      <Student name="Juan Dela Cruz" course="BSIT-3A" />
      <Student name="Maria Santos" course="BSCS-2B" />
      
      <Footer />
    </>
  );
}
export default App;