
const SideNavbar = () => {
    return (
        <div className="fixed top-0 left-0 h-full w-64 bg-gray-800 text-white">
            <div className="p-4">
                <h1 className="text-xl font-bold">SideNavbar</h1>
                <ul className="mt-4">
                    <li className="py-2">
                        <a href="/" className="block px-4 py-2 text-white hover:bg-gray-700 transition-all ease-linear">
                            Home
                        </a>
                    </li>
                </ul>
            </div>
        </div> 
    )
}

export default SideNavbar