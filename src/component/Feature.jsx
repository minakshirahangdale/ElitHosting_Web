import { FaArrowRightLong } from "react-icons/fa6";
import {serviceProvider} from '../assets/assets';

const Feature = () => {
  return (
    <div className='py-20 bg-gray-50'>
        <div className='container mx-auto px-6'>
            <div className='text-center'>
                <h1 className='text-3xl md:text-4xl text-dark 
                font-bold mb-4'>We Provide Hosting Solution</h1>
                <p className='text-dark/80 max-w-xl mx-auto'>select your solution and we will help you narrow down
                 our best high-speed options to fit your needs.</p>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mt-8'>
                {/* <div className='bg-white p-12 rounded-2xl border 
                border-primary'>
                    <img className='mb-6' src={assets.sharedHosting} alt="" />
                    <h3 className='text-xl text-dark font-bold mb-4'>Shared Hosting</h3>
                    <p className='text-dark/80 mb-6'>Shared Hosting The most popular hosting plan 
                    available and comes at one of the most</p>
                    <a className='flex items-center gap-2' href="#">
                        View Details 
                        <FaArrowRightLong/>
                    </a>
                </div> */}
                {/* from assets.jsx se yha Daynamically set krege */}
                {serviceProvider.map((service, index)=>(
                <div key={index} className='bg-white p-12 rounded-2xl border 
                border-primary'>
                    <img className='mb-6' src={service.image} alt="" />
                    <h3 className='text-xl text-dark font-bold mb-4'>{service.title}</h3>
                    <p className='text-dark/80 mb-6'>{service.content}</p>
                    <a className='flex items-center gap-2' href="#">
                        View Details 
                        <FaArrowRightLong/>
                    </a>
                </div>
                ))}
            </div>
        </div>
    </div>
  )
}

export default Feature;