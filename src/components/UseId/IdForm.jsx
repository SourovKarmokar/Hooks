import React , {useId} from 'react'

const IdForm = () => {
    const userNameId = useId()
    const passwordHint = useId()

  return (
    <div className='flex flex-col p-4'>
        <h1>This is a Simple form</h1>
        <form action="">
            <div className='mx-2'>
                <label htmlFor={userNameId}>User Name</label>
                <input 
                type="text"
                id = {userNameId}
                className='border mx-2 rounded border-slate-300'
                 />
            </div>

            <div className='mx-2'>
                
                <input 
                type="text"
                className='border mx-2 rounded border-slate-300'
                aria-describedby= {passwordHint}
                 />
                 <p id= {passwordHint}>Password should be 8 charactars long.</p>
            </div>
        </form>
    </div>
  )
}

export default IdForm
