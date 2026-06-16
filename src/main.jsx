import { createRoot } from 'react-dom/client';
import {useForm} from 'react-hook-form';

function Task4(){
  const {register , handleSubmit , formState: {errors}}= useForm({
    defaultValues : {
      name: 'John',
      city: 'Tashkent',
      age: 16
    }
  });
  const onSubmit=(data)=>{
   console.log(data)
  }

  return(
    <>
    <form onSubmit={handleSubmit(onSubmit)}>
      <input style={{marginRight:'8px'}} {...register('name', {required:'Name id required'})} type="text" />
      {errors.name && <p style={{color:'red'}}>{errors.name.message}</p>}
      <input style={{marginRight:'8px'}} {...register('age', {required: 'Age is required', valueAsNumber: true})} type="number" />
      {errors.age && <p style={{color:'red'}}>{errors.age.message}</p>}
      <input style={{marginRight:'8px'}} {...register('city',{required: 'City is required'})} type="text" />
      {errors.city && <p style={{color:'red'}}>{errors.city.message}</p>}
      <button type="submit">Submit</button>
    </form>
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <>
  <Task4/>
  </>
)
