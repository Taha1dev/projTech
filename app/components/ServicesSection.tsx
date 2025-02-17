'use client'
import MagicButton from './ui/MagicButton'
import { services } from '../constants'

export default function ServicesSection() {
  return services.map((service, index) => (
    <div
      key={service.id}
      className={` ${
        index === 0 || index === services.length - 1 ? 'bg-[#1b2023]' : ''
      }`}
    >
      <main className='container min-h-screen mx-auto w-full grid grid-cols-1 lg:grid-cols-7 gap-8 sm:gap-12 lg:gap-16 lg:py-52 py-16 px-4 sm:px-6 lg:px-8'>
        
        <div className='lg:h-screen flex flex-col col-span-1 lg:col-span-3 lg:sticky top-0'>
          <h2 className='uppercase text-sm font-bold text-[#5686F6] tracking-wide'>
            our services
          </h2>
          <h3 className='text-4xl sm:text-5xl lg:text-6xl bg-gradient-to-b from-[#5686F6] inline-block text-transparent bg-clip-text to-[#4465f3] font-normal leading-tight sm:leading-[70px] lg:leading-[86px] mb-6'>
            {service.title}
          </h3>
          <p className='text-gray-400 text-base sm:text-lg leading-relaxed'>
            {service.description}
          </p>
          <div className='mt-6 sm:mt-8'>
            <MagicButton value={service.cta.value} />
          </div>
        </div>

        <div className='flex flex-col col-span-1 lg:col-span-4 gap-6 sm:gap-8 lg:gap-16'>
          {service.data.map((item, index) => (
            <div
              key={item.id}
              className='flex flex-col sm:flex-row items-center bg-[#1b2023] border border-[#0f1213] rounded-[20px] sm:rounded-[25px] lg:rounded-[30px] shadow-xl hover:shadow-2xl transition-shadow duration-300 opacity-0 animate-fade-in-up'
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <img
                src={item.image}
                alt={item.title}
                className='w-full sm:w-2/5 lg:w-1/4 h-48 sm:h-auto lg:h-full object-cover rounded-t-[20px] sm:rounded-l-[25px] lg:rounded-l-[30px] sm:rounded-tr-none'
              />

              <div className='w-full sm:flex-1 p-4 sm:p-6 lg:p-8'>
                <h3 className='text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-3 sm:mb-4'>
                  {item.title}
                </h3>
                <p className='text-gray-400 text-sm sm:text-base lg:text-lg leading-relaxed'>
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  ))
}
