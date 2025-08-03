import { useForm, Form } from "react-hook-form"
import './App.css'

function App() {



        const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting},
  } = useForm();

  async function onSubmit(data){
    await new Promise((resolve,reject) =>{
     setTimeout(resolve,5000);
     console.log("Submitting the form",data); 
    })
  }
   
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      
      <div>
        <label>First Name</label>
        <input {...register("firstname", { 
          required: true, 
          minLength: {value:3,message: "Min length 3"},
          maxLength: {value:10,message: "Max length 10"}})}/>
          {errors.firstname && <p id = "error-msg">{errors.firstname.message}</p>}
      </div>
      <br/>
      <div>
        <label>Middle Name</label>
        <input {...register("middlename")}/>
      </div>
      <br/>
      <div>
        <label>Last Name</label>
        <input {...register("lastname", { pattern: /^[A-Za-z]+$/i })}/>
      </div>
      <br/>
      <input type="submit" disabled = {isSubmitting}
      value={isSubmitting ? "Submitting" : "Sumbit"}/>
    </form>
      
  )
}

export default App
