import React from 'react'
import Container from './layout/Container'
import Button from './layout/Button'
import Flex from './layout/Flex'


const Header = () => {
  return (
    <header className=' text-white bg-Primary'>
      <nav>
        <Container>
          <Flex className= "justify-between items-center py-5 ">
            <img src="logo.png" alt="logo" />
            <ul className='flex gap-7 '>
              <li>হোম</li>
              <li>আমাদের কোর্সসমহ</li>
              <li>যোগাযোগ</li>
              <li>ক্যারিয়ার গাইডলাইন</li>
            </ul>

            <Button className='bg-[#415a77] py-1 px-[58px] rounded-[10px]' title="কোর্স দেখুন" />
          </Flex>






        </Container>

      </nav>
    </header>
  )
}

export default Header