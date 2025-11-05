import React, { useState } from 'react';
import web from'../assets/Cweb.jpg'
import graphic from'../assets/Cgraphic.jpg'
import sequrity from'../assets/Csequrity.jpg'
import film from'../assets/Cfilm.jpg'
import marketing from'../assets/Cmarketing.jpg'
import Button from './layout/Button';
import Container from './layout/Container';

const Course = () => {
    const [data, setdata] =useState(3)
    const course_list = [
        {
            img :web,
            title:'Diploma in Mern Steak Development',
            price: 12000
        },
        {
            img :graphic,
            title:'Professional Graphic Design',
            price: 10000
        },
        {
            img :marketing,
            title:'Professional Digital Marketing',
            price: 12000
        },
        {
            img :sequrity,
            title:'Syber Sequrity Expert',
            price: 15000
        },
        {
            img :film,
            title:'Film & Media',
            price: 8000
        },
    ]
    const increase =()=>{
        setdata(course_list.length)
    }
    const decrease =()=>{
        setdata(3)
    }
    return (
        <div className='mt-36 '>

            <Container>
                <div className='text-center text-black'>
                <h2 className='text-5xl font-semibold mb-3'>জনপ্রিয় কোর্সসমূহ</h2>
            <p>দেশ ও দেশের বাইরে বর্তমানে যে স্কিলগুলোর চাহিদা সবচেয়ে বেশি, সেসব দিয়েই  সাজানো হয়েছে  <br />আমাদের কোর্স লিস্ট। এখান থেকে আপনার সুবিধামত অনলাইন বা <br />অফলাইন কোর্সে এনরোল করতে পারবেন যেকোনো সময়।</p>
            </div>
           <div className='mt-5 grid grid-cols-3 mx-auto'>
             {
                course_list.slice(0,data).map((list, index)=><div className='bg-gray-400 w-[270px] flex flex-col items-center justify-center py-3 px-3 rounded-xl mt-5 '>
                    <img className='h-[200px] w-[250px] rounded-t-xl pb-3' src={list.img} alt="" />
                    <h3 className='text-xl text-white '>{list.title}</h3>
                    <div className='flex gap-12'>
                        <p className='text-xl text-white'>{list.price}</p>
                    <Button title='Get Discount' className='bg-[#415a77] py-2 px-5 rounded-[10px] text-white' ></Button>
                    </div>
                </div>)
            }
           
           </div>
            <div className='flex justify-center mt-8'>
                {
                    data ==course_list.length ? <button className='bg-[#415a77] py-2 px-5 rounded-[10px] text-white' onClick={()=>decrease()}>View Less</button>: <button className='bg-[#415a77] py-2 px-5 rounded-[10px] text-white'  onClick={()=>increase()} >View More</button>
                }
            </div>
            </Container>
        </div>
    );
};

export default Course;