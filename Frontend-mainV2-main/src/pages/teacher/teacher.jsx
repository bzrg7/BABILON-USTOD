import TeacherForm from '../../components/teacher-form/teacher-form';

export default function Teacher() {  
  return (  
    <div style={{height:"100vh"}} className="container my-4">  
      <div className="mb-4">  
        <h1 className="h2 font-weight-bold ">Стать наставником</h1>  
      </div>  
      <div className="card w-100">  
        <div className="card-body w-100">  
          <TeacherForm/>  
        </div>  
      </div>  
    </div>  
  );  
}
