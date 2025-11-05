import React from 'react';

const Categorye = ({data}) => {
    return (
        <div className='bg-gray-400 w-52 h-32 rounded-xl flex flex-col justify-center items-center gap-2 '>
            <img className='h-[60px] w-fit'  src={data.img} alt="" />
            <h3 className='text-xl font-semibold'>{data.title}</h3>
        </div>
    );
};

export default Categorye;