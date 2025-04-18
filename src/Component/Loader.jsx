import React from 'react'

const Loader = () => {
  return (

      <div className="w-full h-screen flex flex-col items-center justify-center bg-gray-100">
        <div className="flex items-center justify-center space-x-2">
          <div className="w-12 h-12 border-4 border-t-4 border-blue-500 border-solid rounded-full animate-spin"></div>
          <span className="text-xl font-medium text-gray-700">Loading...</span>
        </div>
      </div>
    
  )
}

export default Loader
