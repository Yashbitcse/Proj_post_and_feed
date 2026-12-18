import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
const CreatePost = () => {
    const navigate=useNavigate()
    const handle=async(e)=>{
    e.preventDefault()
    const formdata=new FormData(e.target)
    axios.post('http://localhost:3000/create-post',formdata)
    .then((res)=>{
        navigate('/feed')
    })
    }
    return (
        <section className='create-post-section'>
            <h1>Create post</h1>

            <form onSubmit={handle}>
                <input type="file" name="image" accept="image/*" />
                <input type="text" name='caption' placeholder='Enter caption' required />
                <button type='submit'>Submit</button>
            </form>
        </section>
    )
}

export default CreatePost