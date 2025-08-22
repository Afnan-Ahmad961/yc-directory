import React from 'react'
import Form from 'next/form'
import ResetButton from './ResetButton'

function SearchBar({query}: {query?: string}) {
  return (
    <Form action='/' scroll={false} className='bg-white h-20 w-2/3 rounded-full border-5 border-black flex gap-3 search-form'>
        <input type='text' name="query" placeholder='Search Startup' defaultValue={query} className='border-none p-5 text-xl text-black text-bold outline-0 w-9/12'/>
        {query &&<ResetButton/>}
        <button className='w-16 h-16 my-auto ml-auto mr-5 rounded-full bg-black text-3xl text-white' type="submit">S</button>

    </Form>
  )
}

export default SearchBar