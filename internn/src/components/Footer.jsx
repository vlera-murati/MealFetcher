import React from 'react'

function Footer() {
  return (
    
    <footer className=" w-full  shadow-md z-50">
      <div className="w-full px-6 py-8"> 
        <div className="lg:flex w-full">
          <div className="lg:w-2/5">
            <div>
              <a href="#">
                <img
                  className="w-auto h-7"
                  src="./src/images/CyberAcademy.png"
                  alt="Cyber Academy Logo"
                />
              </a>

              <p className="mt-2 text-gray-500 dark:text-gray-400">
                Join 31,000+ others and never miss out on new tips, tutorials, and more.
              </p>

              <div className="flex mt-6 space-x-4">
              </div>
            </div>
          </div>

          <div className="mt-6 lg:mt-0 lg:flex-1">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            </div>
          </div>
        </div>

        <hr className="h-px my-6 bg-gray-200 border-none dark:bg-gray-700" />

        <div>
          <p className="text-center text-gray-500 dark:text-gray-400">
            Cyber-Academy 2025 - All rights reserved
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
