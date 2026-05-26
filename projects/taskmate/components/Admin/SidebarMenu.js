import Link from "next/link";

export default function SidebarMenu({ toggleMenu, onToggleMenu }) {
  return (
    <>
      <button onClick={() => onToggleMenu(!toggleMenu)} data-drawer-target="sidebar-multi-level-sidebar" data-drawer-toggle="sidebar-multi-level-sidebar" aria-controls="sidebar-multi-level-sidebar" type="button" className="text-heading bg-transparent box-border border border-transparent hover:bg-neutral-secondary-medium focus:ring-4 focus:ring-neutral-tertiary font-medium leading-5 rounded-base ms-3 mt-22 sm:mt-8 text-sm p-2 focus:outline-none w-10 h-10 ml-auto sm:hidden">
        <span className="sr-only">Open sidebar</span>
        <svg className="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
      <path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="M5 7h14M5 12h14M5 17h10"/>
        </svg>
      </button>
      <aside id="sidebar-multi-level-sidebar" className={`fixed top-39.75 sm:top-30 md:top-21.5 left-0 z-40 w-64 h-screen transition-transform sm:translate-x-0  ${toggleMenu ? "sm:translate-x-0" : "-translate-x-full"}`} aria-label="Sidebar">
        <div className="h-full px-3 py-4 overflow-y-auto bg-neutral-900 border-e border-zinc-300 dark:border-zinc-800">
            <ul className="space-y-2 font-medium">
              <li>
                  <Link href="/admin/dashboard" className="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
                    <svg className="w-5 h-5 transition duration-75 group-hover:text-fg-brand" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6.025A7.5 7.5 0 1 0 17.975 14H10V6.025Z"/><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.5 3c-.169 0-.334.014-.5.025V11h7.975c.011-.166.025-.331.025-.5A7.5 7.5 0 0 0 13.5 3Z"/></svg>
                    <span className="ms-3">Dashboard</span>
                  </Link>
              </li>
              <li>
                  <Link href="/admin/users" className="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
                    <svg className="shrink-0 w-5 h-5 transition duration-75 group-hover:text-fg-brand" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="M16 19h4a1 1 0 0 0 1-1v-1a3 3 0 0 0-3-3h-2m-2.236-4a3 3 0 1 0 0-4M3 18v-1a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Zm8-10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/></svg>
                    <span className="flex-1 ms-3 whitespace-nowrap">Users</span>
                  </Link>
              </li>
            </ul>
        </div>
      </aside>
    </>
  )
}
