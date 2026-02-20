import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"
import { Mail, Menu, X } from "lucide-react"
import { useState } from "react"


export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <header className="flex flex-col sm:flex-row justify-between items-center px-4 sm:px-8 lg:px-12 py-4 sm:py-6 gap-4 sm:gap-0">
        <div className="text-2x1 font-bold flex items-center justify-between w-full sm:w-auto">
          <div>
            <span className="text-red-500">Fire</span>
            <span className="text-orange-500">From</span>
          </div>
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="sm:hidden p-2 hover:bg-gray-100 rounded-lg"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        <nav className={`${mobileMenuOpen ? 'flex' : 'hidden'} sm:flex flex-col sm:flex-row gap-4 sm:gap-4 lg:gap-10 text-gray-800 font-medium text-sm sm:text-base w-full sm:w-auto`}>
          <Link to="/reports" className="px-4 py-2 sm:p-0 hover:text-orange-500 transition rounded-lg sm:rounded-none hover:bg-gray-100 sm:hover:bg-transparent">
            Reports
          </Link>
          <Link to="/analytics" className="px-4 py-2 sm:p-0 hover:text-orange-500 transition rounded-lg sm:rounded-none hover:bg-gray-100 sm:hover:bg-transparent">
            Analytics
          </Link>
          <Link to="/transcription" className="px-4 py-2 sm:p-0 hover:text-orange-500 transition rounded-lg sm:rounded-none hover:bg-gray-100 sm:hover:bg-transparent">
            Transcription
          </Link>
          <Link to="/templates" className="px-4 py-2 sm:p-0 hover:text-orange-500 transition rounded-lg sm:rounded-none hover:bg-gray-100 sm:hover:bg-transparent">
            Form Templates
          </Link>
        </nav>

      </header>

      <main className="flex flex-col items-center justify-center text-center flex-1 px-4 sm:px-6 py-8 sm:py-12">
        <h1 className="text-4xl sm:text-5xl lg:text-5xl font-extrabold text-gray-900 leading-tight max-w-3xl mb-4 sm:mb-6">
          Less paperwork. More action. <br /> With{" "}
          <span className="text-orange-500">FireForm</span>
        </h1>

        <p className="text-sm sm:text-base text-gray-500 max-w-2xl mb-8 sm:mb-10">
          Firefighters spend countless hours filling out reports and completing paperwork after every operation. It's a necessary part of the job — but it's slow, repetitive, and spread across multiple systems.
          <br/>
          The result?
        </p>

        <Link to="/dashboard">
          <Button className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-4 sm:px-6 py-3 sm:py-5 text-sm sm:text-lg hover:opacity-90">
            <Mail className="mr-2 h-4 w-4"/>
            Login with Email
          </Button>
        </Link>
      </main>
    </div>
  )
}
