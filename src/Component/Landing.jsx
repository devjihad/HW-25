import React from 'react'
import Button from './layout/Button'
import Container from './layout/Container'
import image from '../assets/img.png'

const Landing = () => {
  return (
    <div className='pb-52 bg-Primary'>
        <Container>
          <div className='flex justify-end pt-16  '>
              <div className='text-white w-1/2'>
            <h2 className='text-[50px] font-bold leading-24'>দেশের সর্ব বৃহৎ <br />  আইটি ট্রেনিং প্লাটফর্ম </h2>
            <p className='mt-5 text-[20px] leading-10'>আইটি ট্রেনিং এর মাধ্যমে নিজেকে স্বাবলম্বী করুন। নিজেকে <br /> আইটি এক্সপার্ট হিসেবে গড়ে তুলুন</p>
              <Button className='bg-[#415a77] py-1 px-[58px] rounded-[10px] mt-10' title="কোর্স দেখুন" />
            </div>

            <div className='w-1/2 flex justify-end'>
                <img className='rounded-2xl' src={image} alt="" />
            </div>

          </div>
        </Container>
    </div>
  )
}

export default Landing