import { useState } from 'react'
import { motion } from 'framer-motion';
import './index.css'

function App() {
  const [ bgColor, setBgColor ] = useState<string>("white");

  const handleChange = () => {
    const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
    setBgColor(randomColor);
  }

  return (
    <>
    <motion.div 
    className='flex flex-col justify-center items-center min-h-screen transition-all duration-700'
    initial= {{ opacity: 0}}
    animate= {{ opacity: 1}}
    style={{backgroundColor: bgColor}}> 

    <motion.div
    className='bg-white/20 backdrop-blur-md p-8 rounded-2xl shadow-2xl text-center border border-white/20'
    initial={{ scale: 0.6, opacity: 0}}
    animate= {{ opacity: 1, scale: 1}}
    transition={{duration: 0.4}}>
      <h1 className='text-3xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-red-700 via-pink-600 to-blue-700'>
        Random Color Changer</h1>

        <p className='text-gray-700 text-lg mb-6'>
          Click the button below to change the background to a random color.</p>
         <motion.button
         onClick= {handleChange}
         whileHover={{scale: 1.05, backgroundColor:"#22c55e"}}
         whileTap={{scale: 0.3}}
         transition={{type: "spring", stiffness: 300}}
         className='px-6 py-3 rounded-4xl font-semibold text-green-900 text-2xl
          bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-700
           hover:to-emerald-700  transition-all duration-400 cursor-pointer'>Click

         </motion.button>
    </motion.div>
    </motion.div>

    </>
  )
}
  

export default App
