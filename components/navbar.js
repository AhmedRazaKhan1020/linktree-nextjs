// import React from 'react'
// import Link from 'next/link'

// const Navbar = () => {
//   return (
//     <>
//       <div className='flex justify-between bg-white ml-3 mr-3 rounded-full backdrop-blur-2xl text-black  p-1 pr-2'>
//         <ul className='m-5 '>
//           <Link href={"/"}><li className='inline-block pl-5 font-bold text-3xl text-[#254F1A]'><h1>LinkTree ⸙</h1></li></Link>
//         </ul>
//         <ul className='m-5 '>
//           <Link href={"/"}><li className='text-lg inline-block pl-10 font-medium'>Home</li></Link>
//           <Link href={"./bittree"}><li className='text-lg inline-block pl-5 font-medium'>My BitTree</li></Link>
//           <Link href={"./generate"}><li className='text-lg inline-block pl-5 font-medium'>Let Generate</li></Link>
//         </ul>
//         {/* <div className='m-5 text-xl'>
//             <button className='bg-[#D2E823] border p-2 rounded w-20 transition-all text-[#254F1A] border-black cursor-pointer font-bold border-none shadow-3xl hover:opacity-40'>Login</button>
//             <button className='bg-[#D2E823] border p-2 rounded w-20 transition-all text-[#254F1A] border-black ml-5  cursor-pointer font-bold border-none shadow-3xl hover:opacity-40'>SignIn</button>
//         </div> */}

//       </div>
//     </>
//   )
// }

// export default Navbar
"use client"
import React from 'react'
import Link from 'next/link'
import { Menu, X, TreePine } from 'lucide-react'

const Navbar = () => {
  // Handle menu toggle with vanilla JavaScript
  const handleMenuToggle = (event) => {
    const button = event.currentTarget
    const menu = button.parentElement.nextElementSibling
    const isOpen = menu.style.maxHeight && menu.style.maxHeight !== '0px'
    
    if (isOpen) {
      // Close menu
      menu.style.maxHeight = '0px'
      menu.style.opacity = '0'
      button.setAttribute('aria-expanded', 'false')
    } else {
      // Open menu
      menu.style.maxHeight = menu.scrollHeight + 'px'
      menu.style.opacity = '1'
      button.setAttribute('aria-expanded', 'true')
    }
  }

  // Handle menu item clicks to close mobile menu
  const handleMenuItemClick = (event) => {
    const menuItem = event.currentTarget
    const menu = menuItem.closest('.mobile-menu')
    if (menu) {
      menu.style.maxHeight = '0px'
      menu.style.opacity = '0'
      const button = menu.previousElementSibling.querySelector('[aria-expanded]')
      if (button) {
        button.setAttribute('aria-expanded', 'false')
      }
    }
  }

  // Handle overlay click to close menu
  const handleOverlayClick = (event) => {
    const overlay = event.currentTarget
    const menu = document.querySelector('.mobile-menu')
    if (menu) {
      menu.style.maxHeight = '0px'
      menu.style.opacity = '0'
      const button = document.querySelector('[aria-expanded]')
      if (button) {
        button.setAttribute('aria-expanded', 'false')
      }
    }
    overlay.style.display = 'none'
  }

  // Show/hide overlay based on menu state
  const toggleOverlay = (show) => {
    let overlay = document.querySelector('.menu-overlay')
    if (!overlay) {
      overlay = document.createElement('div')
      overlay.className = 'menu-overlay fixed inset-0 bg-black/20 backdrop-blur-sm z-[-1] md:hidden'
      overlay.onclick = handleOverlayClick
      document.body.appendChild(overlay)
    }
    overlay.style.display = show ? 'block' : 'none'
  }

  // Enhanced menu toggle with overlay
  const enhancedMenuToggle = (event) => {
    handleMenuToggle(event)
    const button = event.currentTarget
    const isExpanded = button.getAttribute('aria-expanded') === 'true'
    toggleOverlay(isExpanded)
  }

  return (
    <nav className="relative">
      {/* Main navbar container */}
      <div className="mx-3 my-2 bg-white/90 backdrop-blur-lg rounded-full shadow-lg border border-gray-100">
        <div className="flex items-center justify-between px-6 py-3">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <TreePine className="w-8 h-8 text-[#254F1A] group-hover:scale-110 transition-transform duration-200" />
            <span className="text-2xl md:text-3xl font-bold text-[#254F1A] group-hover:text-[#1a3d14] transition-colors duration-200">
              LinkTree
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              href="/" 
              className="text-gray-700 hover:text-[#254F1A] font-medium transition-colors duration-200 relative group"
            >
              Home
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#254F1A] group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link 
              href="/bittree" 
              className="text-gray-700 hover:text-[#254F1A] font-medium transition-colors duration-200 relative group"
            >
              My BitTree
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#254F1A] group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link 
              href="/generate" 
              className="text-gray-700 hover:text-[#254F1A] font-medium transition-colors duration-200 relative group"
            >
              Let Generate
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#254F1A] group-hover:w-full transition-all duration-300"></span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={enhancedMenuToggle}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            aria-label="Toggle menu"
            aria-expanded="false"
          >
            <Menu className="w-6 h-6 text-gray-700 menu-icon-open" />
            <X className="w-6 h-6 text-gray-700 menu-icon-close hidden" />
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        <div 
          className="mobile-menu md:hidden overflow-hidden transition-all duration-300 ease-in-out"
          style={{ maxHeight: '0px', opacity: '0' }}
        >
          <div className="px-6 pb-4 space-y-2 border-t border-gray-100">
            <Link 
              href="/" 
              onClick={handleMenuItemClick}
              className="block py-3 text-gray-700 hover:text-[#254F1A] font-medium transition-colors duration-200 hover:bg-gray-50 rounded-lg px-3"
            >
              Home
            </Link>
            <Link 
              href="/bittree" 
              onClick={handleMenuItemClick}
              className="block py-3 text-gray-700 hover:text-[#254F1A] font-medium transition-colors duration-200 hover:bg-gray-50 rounded-lg px-3"
            >
              My BitTree
            </Link>
            <Link 
              href="/generate" 
              onClick={handleMenuItemClick}
              className="block py-3 text-gray-700 hover:text-[#254F1A] font-medium transition-colors duration-200 hover:bg-gray-50 rounded-lg px-3"
            >
              Let Generate
            </Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        .menu-icon-open,
        .menu-icon-close {
          transition: opacity 0.2s ease-in-out;
        }
        
        button[aria-expanded="true"] .menu-icon-open {
          display: none;
        }
        
        button[aria-expanded="true"] .menu-icon-close {
          display: block;
        }
        
        button[aria-expanded="false"] .menu-icon-open {
          display: block;
        }
        
        button[aria-expanded="false"] .menu-icon-close {
          display: none;
        }
      `}</style>
    </nav>
  )
}

export default Navbar