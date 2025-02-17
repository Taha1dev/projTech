'use client'
import Image from 'next/image'
import Link from 'next/link'
import Select from 'react-select'
import logo from '@/public/logo.png'
import { useState } from 'react'
import { Bars2Icon, XMarkIcon } from '@heroicons/react/24/outline'

export default function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const countryOptions = [
    { value: 'uae', label: 'United Arab Emarites' },
    { value: 'us', label: 'United States' },
  ]

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header className='container mx-auto py-8'>
      <nav className='flex justify-between items-center rounded-full bg-[#525965] text-white bg-opacity-25 border border-white/10 px-6 md:px-14 py-4 gap-6 md:gap-14'>
        <Image src={logo} alt='logo' loading='lazy' />

        <div className='md:hidden'>
          <button
            onClick={toggleMenu}
            className='text-white focus:outline-none'
          >
            {isMenuOpen ? (
              <XMarkIcon className='h-8 w-8' />
            ) : (
              <Bars2Icon className='h-8 w-8' />
            )}
          </button>
        </div>

        <div className='hidden md:flex gap-12 items-center'>
          {[
            'Home',
            'About us',
            'Our Projects',
            'Our Services',
            'Our Process',
            'FAQ',
            'Contact us',
          ].map((item, i) => (
            <Link
              className='font-medium text-lg'
              key={i}
              href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {item}
            </Link>
          ))}
        </div>

        <div className='w-48 hidden md:block'>
          <Select
            styles={{
              control: provided => ({
                ...provided,
                backgroundColor: 'transparent',
                border: 'none',
                color: 'white',
              }),
              singleValue: provided => ({
                ...provided,
                color: 'white',
              }),
              placeholder: provided => ({
                ...provided,
                color: 'white',
              }),
              menu: provided => ({
                ...provided,
                backgroundColor: '#525965',
              }),
              option: (provided, state) => ({
                ...provided,
                backgroundColor: state.isSelected ? '#525965' : '#525965',
                color: state.isSelected ? 'white' : 'white',
                '&:hover': {
                  backgroundColor: '#6b7280',
                },
              }),
            }}
            options={countryOptions}
            placeholder='Select Country'
          />
        </div>

        {isMenuOpen && (
          <div className='md:hidden absolute top-20 left-0 right-0 bg-[#525965] bg-opacity-95 border border-white/10 p-6'>
            <div className='flex flex-col gap-4'>
              {[
                'Home',
                'About us',
                'Our Projects',
                'Our Services',
                'Our Process',
                'FAQ',
                'Contact us',
              ].map((item, i) => (
                <Link
                  className='font-medium text-lg'
                  key={i}
                  href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={toggleMenu}
                >
                  {item}
                </Link>
              ))}
            </div>
            <div className='mt-4'>
              <Select
                styles={{
                  control: provided => ({
                    ...provided,
                    backgroundColor: 'transparent',
                    border: 'none',
                    color: 'white',
                  }),
                  singleValue: provided => ({
                    ...provided,
                    color: 'white',
                  }),
                  placeholder: provided => ({
                    ...provided,
                    color: 'white',
                  }),
                  menu: provided => ({
                    ...provided,
                    backgroundColor: '#525965',
                  }),
                  option: (provided, state) => ({
                    ...provided,
                    backgroundColor: state.isSelected ? '#525965' : '#525965',
                    color: state.isSelected ? 'white' : 'white',
                    '&:hover': {
                      backgroundColor: '#6b7280',
                    },
                  }),
                }}
                options={countryOptions}
                placeholder='Select Country'
              />
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
