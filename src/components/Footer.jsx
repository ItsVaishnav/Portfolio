import React from 'react'

export default function Footer() {
  return (
    <footer className="p-4 bg-gray-200 dark:bg-gray-700 text-center">
      <p>© {new Date().getFullYear()} Vaishnav Ghadge. All rights reserved.</p>
    </footer>
  )
}
