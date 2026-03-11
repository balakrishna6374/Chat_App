import React, { useContext } from 'react'
import Sidebar from '../components/Sidebar.jsx'
import ChatContainer from '../components/ChatContainer.jsx'
import RightSidebar from '../components/RightSidebar.jsx'
import { ChatContext } from '../context/ChatContext.jsx'

function Home() {
  const { selectedUser } = useContext(ChatContext)

  return (
    <div className="w-full h-screen bg-gradient-to-br from-[#0f172a] via-[#020617] to-black flex items-center justify-center p-2 sm:p-6">
      
      <div
        className={`w-full h-full max-w-7xl backdrop-blur-2xl bg-white/5 border border-white/10 
        rounded-3xl shadow-2xl overflow-hidden transition-all duration-300 ease-in-out 
        grid grid-cols-1 relative
        ${
          selectedUser
            ? 'md:grid-cols-[1fr_1.6fr_1fr] xl:grid-cols-[1fr_2fr_1fr]'
            : 'md:grid-cols-2'
        }`}
      >

        <Sidebar />

        <div className="border-x border-white/10">
          <ChatContainer />
        </div>

        <RightSidebar />

      </div>
    </div>
  )
}

export default Home
