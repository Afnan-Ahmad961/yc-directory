'use client';

import { X } from "lucide-react";
import Link from "next/link";

function ResetButton() {
    const reset = ()=>{
            const form = document.querySelector('.search-form') as HTMLFormElement;
            if(form) form.reset();
    }    
  return (
    <button className='w-16 h-16 my-auto ml-10 rounded-full bg-black text-3xl text-white' onClick={reset} type="reset">
      <Link href="/" className="search-btn text-white">
          <X className="size-10 mx-auto" />
      </Link>
    </button>
  )
}

export default ResetButton
