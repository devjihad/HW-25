import React from 'react';
import graphic from '../assets/graphic.png'
import web from '../assets/download.png'
import marketing from '../assets/marketing.png'
import sequrity from '../assets/sequrity.png'
import movie from '../assets/movie.png'
import Container from './layout/Container';
import "slick-carousel/slick/slick.css";
import Slider from "react-slick";
import Categorye from './Categorye';
import { BiSolidSkipNextCircle } from "react-icons/bi";
import { BiSolidSkipPreviousCircle } from "react-icons/bi";


const Category = () => {

    function Next(props) {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{ ...style,  background: "gray", padding:'5px' , display:'inline-block', borderRadius:'50%', fontSize:'30px' , position: 'absolute', top: '40%', right:'-50px'}}
      onClick={onClick}>
        <BiSolidSkipNextCircle/>
      </div>  
  );
}

function Preview(props) {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{ ...style,  background: "gray", padding:'5px' , display:'inline-block', borderRadius:'50%', fontSize:'30px' , position: 'absolute', top: '40%', left:'-50px' }}
      onClick={onClick}>
        <BiSolidSkipPreviousCircle/>
    </div>
  );
}

    var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
     nextArrow: <Next />,
    prevArrow: <Preview />
  };

  



    const Item = [
        {
            img: graphic,
            title: 'Graphic Design'
        },
        {
            img: web,
            title: 'Web Development'
        },
        {
            img: marketing,
            title: 'Marketing'
        },
        {
            img: sequrity,
            title: 'Syber Sequrity'
        },
        {
            img: movie,
            title: 'Film & Media'
        },
    ]
    return (
        <div className='text-black   absolute w-full top-[-70px] '>
           
            <Container>
                
                 <Slider {...settings}>
                    {
                Item.map((data,index)=><Categorye data={data}></Categorye>)
            }
                 </Slider>
            
            </Container>
         
        </div>
    );
};

export default Category;