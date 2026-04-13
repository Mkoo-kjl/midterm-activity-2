function App() {
  // ACT 3
  const ScholarshipEligibility=()=>{
  let grade = 92;
  let isLowIncome = true;

  if (grade >= 90 && isLowIncome) {
    return <h1>You Are Eligible for Scholarship</h1>;
  } else {
    return <h1>You Are Not Eligible for Scholarship</h1>;
  }
  }

  const MyGrade=()=>{
    let grade = 70;
    //let remark = "Passed";
    if(grade>=75){
      return(<h1>Passed</h1>);
    }
    else {
      return(<h1>Failed</h1>);
    }

  }
  const MyGradeV2=()=>{
    let grade = 76;
    return(<h1>{(grade) > 75 ? "Passed" : "Failed"}</h1>)

  }
  
  const xcolor="red";

  return(<>
    <h1 className = {xcolor}>My React Project</h1>
    <p>This is my first project.</p>
    <Hello/>
    <MyExp/>
    <AreaOfCircle/>
    <MyGrade/>
    <MyGradeV2/>
    <ScholarshipEligibility/>
    </>
  )
  function Hello() {
    const myStyle={
      color:"green",
      fontSize:"50px",
      backgroundColor:"gray",

    }
    return(<h1 style={myStyle}>Hello Admin</h1>)
  }
  function MyExp() {
  let num1 = 20;
  let num2 = 23;
  const course = "BSIT";
  return(
  <h1>The sum of {num1} and {num2} is {num1+num2}</h1>
)

}

  function computeArea(radius) {
    return 3.1516*radius*radius;

  }

  function AreaOfCircle() {
    const rad = 15;
    return (
      <h1>The area of a circle is {computeArea(rad)}
      , with a radius of {rad}.</h1>
    )
  }

}

  // Activity3: Determine if student is eligible for
  // Scholarship. Requirements: Grade must be 90 above
  // and must be belong to low income.

export default App
