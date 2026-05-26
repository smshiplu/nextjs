import getAllPosts from "@/utils/getAllPosts"
import Logo from "./Logo"
import Navbar from "./Navbar"
import NavItem from "./NavItem"

const navItems = [
  {
    name: "Home",
    href: "/"
  },
  {
    name: "About",
    href: "/about"
  },
  {
    name: "Services",
    href: "/services"
  },
 {
    name: "Blogs",
    href: "/blogs"
  },
  {
    name: "File",
    href: "/file"
  }
]

const navItemsWithSubmenu = ["mission", "vision"];

export default async function Header() {

  const posts = await getAllPosts();
  const postIds = posts.map(post => String(post.id));

  const paths = [...navItemsWithSubmenu, ...postIds];
  
  return (
     <nav className="bg-neutral-100 text-black dark:bg-slate-900 dark:text-white fixed w-full z-20 top-0 inset-s-0 border-b border-default">
        <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
          <Logo/>
          <button data-collapse-toggle="navbar-default" type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary" aria-controls="navbar-default" aria-expanded="false">
              <span className="sr-only">Open main menu</span>
              <svg className="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="M5 7h14M5 12h14M5 17h14"/></svg>
          </button>
          <div className="hidden w-full md:block md:w-auto" id="navbar-default">
            <Navbar>
                {navItems.map((item, idx) => (
                  <NavItem key={idx} item={item} paths={paths} />
                ))}
            </Navbar>
            
          </div>
        </div>
      </nav>
  )
}
