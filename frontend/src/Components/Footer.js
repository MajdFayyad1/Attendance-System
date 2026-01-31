import React from 'react'
import InstagramIcon from '@mui/icons-material/Instagram'
import TwitterIcon from '@mui/icons-material/Twitter'
import FacebookIcon from '@mui/icons-material/Facebook'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import YouTubeIcon from '@mui/icons-material/YouTube'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8 mt-10">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-5">

        {/* Logo / Name */}
        <div className="mb-4 md:mb-0 text-center md:text-left">
          <h2 className="text-white font-bold text-lg">Lebanese International University</h2>
          <p className="text-sm mt-1">&copy; 2025 All Rights Reserved</p>
        </div>

        {/* Social Media Icons */}
        <div className="flex space-x-4">
          <a href="#" className="text-gray-300 hover:text-pink-500 transition transform hover:scale-110">
            <InstagramIcon fontSize="medium" />
          </a>
          <a href="#" className="text-gray-300 hover:text-blue-400 transition transform hover:scale-110">
            <TwitterIcon fontSize="medium" />
          </a>
          <a href="#" className="text-gray-300 hover:text-blue-600 transition transform hover:scale-110">
            <FacebookIcon fontSize="medium" />
          </a>
          <a href="#" className="text-gray-300 hover:text-blue-500 transition transform hover:scale-110">
            <LinkedInIcon fontSize="medium" />
          </a>
          <a href="#" className="text-gray-300 hover:text-red-600 transition transform hover:scale-110">
            <YouTubeIcon fontSize="medium" />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
