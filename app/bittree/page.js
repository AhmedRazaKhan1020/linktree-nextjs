// "use client"
// import Link from 'next/link';
// import React from 'react'
// import { useState } from 'react';
// import Navbar from '@/components/navbar';

// const page = () => {
//       const [inputValue, setInputValue] = useState('');
//   const [submittedValue, setSubmittedValue] = useState('');
//    const handleSubmit = () => {
//     setSubmittedValue(inputValue);
//     setInputValue("")
    
//    }
//   return (
//      <>
//     <section className="bg-[#254F1A] h-160 pt-2 text-white">
//         <Navbar/>
//      <div className='flex  '>
//       <div>
//           <img src={"./Capture10.png"} alt="" width={550} height={100}/>

//         </div>
//         <div className=' w-150 h-100 mt-10 rounded-xl p-10 pl-20 pt-3'>
//             <h1 className='font-bold text-3xl pl-15'>My BitTree</h1><br/>
      
//         <input
//         type="text"
//         placeholder="Type your handle..."
//         value={inputValue}
//         onChange={(e) => setInputValue(e.target.value)}
//         className='px-4 py-2 my-2 focus:outline-white border-2 border-white'
//       />
//       <button onClick={handleSubmit} className=' mx-1 w-fit pl-5 pr-5 p-2.5 bg-slate-900 text-white font-bold '>Show</button><br/><br/><br/>
     
//      {submittedValue ? <Link href={submittedValue} > <span className='text-red-500'>http://localhost:3000/{submittedValue}</span> </Link> : null}
                
              
            
//         </div>
        
//          <div>
//           <img src={"./Capture10.png"} alt="" width={550} height={100}/>
//         </div>
//      </div>
//      </section>
//     </>
//   )
// }

// export default page



'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Navbar from '/components/Navbar'
import { Search, ExternalLink, TreePine, Sparkles, Globe, Copy, Check } from 'lucide-react'

const BitTree = () => {
  const [inputValue, setInputValue] = useState('')
  const [submittedValue, setSubmittedValue] = useState('')
  const [copied, setCopied] = useState(false)

  const handleSubmit = () => {
    if (inputValue.trim()) {
      setSubmittedValue(inputValue.trim())
      setInputValue("")
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit()
    }
  }

  const copyToClipboard = async () => {
    const url = `http://localhost:3000/${submittedValue}`
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy: ', err)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#254F1A] via-[#2d5a1f] to-[#1a3d14] pt-2">
      <Navbar />
      
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-8 lg:py-12">
        <div className="text-center mb-8 lg:mb-12">
          <div className="flex items-center justify-center mb-4">
            <TreePine className="w-8 h-8 text-yellow-300 mr-2" />
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
              My BitTree
            </h1>
            <TreePine className="w-8 h-8 text-yellow-300 ml-2" />
          </div>
          <p className="text-lg md:text-xl text-green-100 max-w-2xl mx-auto">
            Find and access your personalized link tree
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 items-start">
          
          {/* Left Decoration */}
          <div className="hidden lg:block">
            <div className="sticky top-8">
              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
                <div className="text-center">
                  <div className="w-20 h-20 bg-yellow-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Globe className="w-10 h-10 text-yellow-300" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">Share Everywhere</h3>
                  <p className="text-green-100 text-sm">
                    Your BitTree link works on all platforms and devices
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Center Search Section */}
          <div className="lg:col-span-1">
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 md:p-8 border border-white/20 shadow-2xl">
              
              {/* Search Form */}
              <div className="mb-8">
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-[#254F1A] font-bold mr-3">
                    <Search className="w-4 h-4" />
                  </div>
                  <h2 className="text-xl md:text-2xl font-semibold text-white">Find Your BitTree</h2>
                </div>
                
                <div className="space-y-4">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Enter your handle..."
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="w-full px-6 py-4 bg-white/90 backdrop-blur-sm rounded-full border-2 border-transparent focus:border-yellow-400 focus:outline-none transition-all duration-300 text-gray-800 placeholder-gray-500 pr-24"
                    />
                    <button 
                      onClick={handleSubmit}
                      disabled={!inputValue.trim()}
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 disabled:opacity-50 disabled:cursor-not-allowed bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-[#254F1A] font-bold py-2 px-6 rounded-full transition-all duration-300 transform hover:scale-105 disabled:hover:scale-100"
                    >
                      Find
                    </button>
                  </div>
                </div>
              </div>

              {/* Result Section */}
              {submittedValue && (
                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30">
                  <div className="flex items-center mb-4">
                    <Sparkles className="w-5 h-5 text-yellow-300 mr-2" />
                    <h3 className="text-lg font-semibold text-white">Your BitTree Found!</h3>
                  </div>
                  
                  <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4 mb-4">
                    <div className="flex items-center justify-between">
                      <Link 
                        href={`/${submittedValue}`}
                        className="flex items-center text-[#254F1A] hover:text-[#1a3d14] transition-colors duration-200 font-medium"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        <span className="break-all">localhost:3000/{submittedValue}</span>
                      </Link>
                      <button
                        onClick={copyToClipboard}
                        className="ml-2 p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                        title="Copy link"
                      >
                        {copied ? (
                          <Check className="w-4 h-4 text-green-600" />
                        ) : (
                          <Copy className="w-4 h-4 text-gray-600" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link 
                      href={`/${submittedValue}`}
                      className="flex-1 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-[#254F1A] font-bold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105 text-center"
                    >
                      Visit BitTree
                    </Link>
                    <Link 
                      href="/generate"
                      className="flex-1 bg-white/20 hover:bg-white/30 text-white font-bold py-3 px-6 rounded-full border-2 border-white/40 hover:border-white/60 transition-all duration-300 text-center"
                    >
                      Create New
                    </Link>
                  </div>
                </div>
              )}

              {/* Help Text */}
              {!submittedValue && (
                <div className="text-center">
                  <p className="text-green-100 text-sm mb-4">
                    Don't have a BitTree yet?
                  </p>
                  <Link 
                    href="/generate"
                    className="inline-flex items-center bg-white/20 hover:bg-white/30 text-white font-semibold py-3 px-6 rounded-full border-2 border-white/40 hover:border-white/60 transition-all duration-300"
                  >
                    
                    Create Your BitTree
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Right Decoration */}
          <div className="hidden lg:block">
            <div className="sticky top-8">
              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
                <div className="text-center">
                  <div className="w-20 h-20 bg-yellow-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TreePine className="w-10 h-10 text-yellow-300" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">Easy Access</h3>
                  <p className="text-green-100 text-sm">
                    Find any BitTree instantly with just a handle
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Features Section */}
        <div className="lg:hidden mt-12 grid md:grid-cols-2 gap-6">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 text-center">
            <div className="w-16 h-16 bg-yellow-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Globe className="w-8 h-8 text-yellow-300" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Share Everywhere</h3>
            <p className="text-green-100 text-sm">
              Your BitTree link works on all platforms and devices
            </p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 text-center">
            <div className="w-16 h-16 bg-yellow-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <TreePine className="w-8 h-8 text-yellow-300" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Easy Access</h3>
            <p className="text-green-100 text-sm">
              Find any BitTree instantly with just a handle
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BitTree