import React from 'react'

function Nav() {
  return (
    <div>
        <nav className="nav">
            <li className="nav-item">
                <a className="nav-link active" href="#">Home</a>
            </li>
            <li className="nav-item">
                <a className="nav-link disabled" href="#" tabindex="-1" aria-disabled="true">About</a>
            </li>
            <li className="nav-item">
                <a className="nav-link disabled" href="#" tabindex="-1" aria-disabled="true">Contact</a>
            </li>
            <li className="nav-item">
                <a className="nav-link disabled" href="#" tabindex="-1" aria-disabled="true">Register </a>
            </li>
            <li className="nav-item">
                <a className="nav-link disabled" href="#" tabindex="-1" aria-disabled="true">Login</a>
            </li>
        </nav>
    </div>
  )
}

export default Nav