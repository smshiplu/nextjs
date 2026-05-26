
export default function Last5AddedUser( { last5AddedUsers }) {
  return (
  <div className="my-10">
    <h3 className="text-gray-800 dark:text-gray-300 text-xl mb-4">Last 5 Added Users</h3>
      <div className="flex flex-col">
        <div className="overflow-x-auto">
          <div className="inline-block min-w-full ">
              <div className="overflow-hidden border border-gray-200 rounded-lg shadow-sm">
                <table className="min-w-full text-left text-sm font-light">
                    {/* <!-- Table Header --> */}
                    <thead className="border-b text-gray-700 dark:text-white">
                      <tr>
                      <th scope="col" className="px-6 py-4">Name</th>
                      <th scope="col" className="px-6 py-4">Email</th>
                      <th scope="col" className="px-6 py-4">Phone</th>
                      <th scope="col" className="px-6 py-4">Variant</th>
                      <th scope="col" className="px-6 py-4">Member Since</th>
                      </tr>
                    </thead>
                    
                    {/* <!-- Table Body --> */}
                    <tbody className="divide-y divide-gray-200">
                      {last5AddedUsers && last5AddedUsers.map(user => (
                        <tr key={user._id} className="dark:hover:bg-gray-800/70 hover:bg-gray-50 transition-colors">
                            <td className="whitespace-nowrap px-6 py-4 font-medium">{user.full_name}</td>
                            <td className="whitespace-nowrap px-6 py-4">{user.email_address}</td>
                            <td className="whitespace-nowrap px-6 py-4 ">({user.country_code}) {user.phone_number}</td>
                            <td className="whitespace-nowrap px-6 py-4">
                              {user.isAdmin ? 
                                (<span className="inline-flex items-center rounded-full bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
                                  Admin
                                </span>) : 
                                (<span className="inline-flex items-center rounded-full bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-700/10">
                                  Member
                                </span>)
                              }
                              
                            </td>
                            <td className="whitespace-nowrap px-6 py-4">
                              {new Date(Date(user.createdAt)).toDateString()}
                            </td>
                        </tr>
                      ))}

                      
                      {/* <tr className="dark:hover:bg-gray-800/70 hover:bg-gray-50 transition-colors">
                      <td className="whitespace-nowrap px-6 py-4 font-medium">Sarah Chen</td>
                      <td className="whitespace-nowrap px-6 py-4 ">schen@example.com</td>
                      <td className="whitespace-nowrap px-6 py-4 ">(555) 987-6543</td>
                      <td className="whitespace-nowrap px-6 py-4">
                          <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-700/10">
                            Member
                          </span>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4">Mar 05, 2024</td>
                      </tr> */}
                    </tbody>
                </table>
              </div>
          </div>
        </div>
      </div>
  </div>
  )
}
