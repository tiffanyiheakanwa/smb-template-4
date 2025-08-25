"use client"
import * as React from "react"
import { Link } from "react-router-dom"
import { ChevronDownIcon, HamburgerMenuIcon } from "@radix-ui/react-icons"
import { type NavigationMenuLinkProps, NavigationMenuLinkPrimitive, $button } from "./utils" // Assuming these are declared in a utils file

function NavigationMenuLink({
  className,
  children,
  href,
  ...props
}: { children: React.ReactNode; href: string } & NavigationMenuLinkProps) {
  return (
    <NavigationMenuLinkPrimitive
      className={$button({
        className:
          "inline-flex h-6 shrink-0 items-center justify-center gap-1 rounded-full px-3 pb-px tracking-tight hover:bg-[--surface-tertiary] dark:hover:bg-[--dark-surface-tertiary] lg:h-7",
      })}
      href={href}
      {...props}
    >
      {children}
    </NavigationMenuLinkPrimitive>
  )
}

// Assuming the rest of the code is here and needs to be updated

const NavigationMenu = () => {
  const [isOpen, setIsOpen] = React.useState(false)

  const handleToggle = () => {
    setIsOpen(!isOpen)
  }

  const handleOff = () => {
    setIsOpen(false)
  }

  return (
    <nav className="bg-white dark:bg-gray-800">
      <div className="max-w-screen-xl px-4 py-3 mx-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Link to="/" className="text-xl font-bold">
              Logo
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <NavigationMenuLink href="/about">About</NavigationMenuLink>
            <NavigationMenuLink href="/services">Services</NavigationMenuLink>
            <NavigationMenuLink href="/contact">Contact</NavigationMenuLink>
          </div>
          <div className="md:hidden">
            <button onClick={handleToggle} className="text-gray-500 dark:text-white">
              {isOpen ? <ChevronDownIcon /> : <HamburgerMenuIcon />}
            </button>
          </div>
        </div>
        {isOpen && (
          <ul className="md:hidden flex flex-col mt-4 space-y-2">
            <li>
              <Link to="/about" className="block px-4 py-2 text-gray-500 dark:text-white">
                About
              </Link>
            </li>
            <li>
              <Link to="/services" className="block px-4 py-2 text-gray-500 dark:text-white">
                Services
              </Link>
            </li>
            <li>
              <Link to="/contact" className="block px-4 py-2 text-gray-500 dark:text-white">
                Contact
              </Link>
            </li>
          </ul>
        )}
      </div>
    </nav>
  )
}

export default NavigationMenu
