// import Link from "next/link"

import clientPromise from "@/lip/mongodb";
// export default async function Page({ params }) {
//   const { handle } = await params
//    const client = await clientPromise;
//     const db = client.db("bittree")
//     const collection =db.collection("links")
//      // If the handle is already claimed, you cannot create the bittree
//     const item = await collection.findOne({handle:handle})

//   return <div className="flex min-h-screen bg-[#254F1A]  justify-center items-start text-white">
//      <div>
//           <img src={"./Capture10.png"} alt="" width={550} height={100}/>

//         </div>
//     <div className="  border-2 photo flex justify-center flex-col items-center  mt-10 p-6 pb-19  rounded-xl bg-transparent backdrop-blur-3xl  ">
      
//         <img src={item.pic} alt=""  className=" border-white
//          rounded-full w-35 h-35 uppercase"/>
//          <span className="font-bold text-2xl uppercase">@{item.handle}</span>
//          <p>{item.desc}</p>
//          <div className="linksrounded-2xl p-1">
//             {item.links.map((item, index)=>{
//                 return <div key={index} className=" text-[#254F1A] bg-white text-2xl rounded-xl  p1-20 px-20 pt-2 pb-2 font-extrabold hover:blur-3 cursor-pointer   m-1 shadow-3xl hover:bg-[#254F1A] hover:text-white">  
//                       <Link href={item.link}><button className="uppercase cursor-pointer ">{item.linktext}</button></Link>
                        
//                         </div>

//             })}
//          </div>
         
//     </div>
//      <div>
//           <img src={"./Capture10.png"} alt="" width={550} height={100}/>

//         </div>
//   </div>


// }


import Link from "next/link"
// import clientPromise from "/lib/mongodb"
import { ArrowLeft, ExternalLink, Share2, Copy, TreePine, Globe, User } from 'lucide-react'

export default async function Page({ params }) {
  const { handle } = await params
  const client = await clientPromise
  const db = client.db("bittree")
  const collection = db.collection("links")
  
  // If the handle is already claimed, you cannot create the bittree
  const item = await collection.findOne({handle: handle})

  if (!item) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#254F1A] via-[#2d5a1f] to-[#1a3d14] flex items-center justify-center px-4">
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl text-center max-w-md w-full">
          <TreePine className="w-16 h-16 text-yellow-300 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-white mb-4">BitTree Not Found</h1>
          <p className="text-green-100 mb-6">The handle "@{handle}" doesn't exist or has been removed.</p>
          <Link 
            href="/bittree"
            className="inline-flex items-center bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-[#254F1A] font-bold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Search
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#254F1A] via-[#2d5a1f] to-[#1a3d14]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-yellow-300 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-green-300 rounded-full blur-2xl"></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-blue-300 rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      <div className="relative z-10 container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <Link 
            href="/bittree"
            className="flex items-center text-white hover:text-yellow-300 transition-colors duration-200 group"
          >
            <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform duration-200" />
            <span className="font-medium">Back to Search</span>
          </Link>
          
          <div className="flex items-center space-x-4">
            <button className="p-2 bg-white/10 hover:bg-white/20 rounded-full border border-white/20 hover:border-white/40 transition-all duration-200 text-white">
              <Share2 className="w-5 h-5" />
            </button>
            <button className="p-2 bg-white/10 hover:bg-white/20 rounded-full border border-white/20 hover:border-white/40 transition-all duration-200 text-white">
              <Copy className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 py-8 lg:py-12">
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 items-start">
          
          {/* Left Decoration - Hidden on mobile */}
          <div className="hidden lg:block">
            <div className="sticky top-8">
              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
                <div className="text-center">
                  <div className="w-20 h-20 bg-yellow-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Globe className="w-10 h-10 text-yellow-300" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">Connected</h3>
                  <p className="text-green-100 text-sm">
                    All your important links in one beautiful place
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Center Profile Section */}
          <div className="lg:col-span-1">
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 md:p-8 border border-white/20 shadow-2xl">
              
              {/* Profile Header */}
              <div className="text-center mb-8">
                <div className="relative inline-block mb-6">
                  {item.pic ? (
                    <img 
                      src={item.pic} 
                      alt={`@${item.handle}`}
                      className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-4 border-white/30 shadow-xl"
                    />
                  ) : (
                    <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-white/20 border-4 border-white/30 shadow-xl flex items-center justify-center">
                      <User className="w-12 h-12 md:w-16 md:h-16 text-white/70" />
                    </div>
                  )}
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-400 rounded-full border-4 border-white flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                </div>
                
                <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
                  @{item.handle}
                </h1>
                
                {item.desc && (
                  <p className="text-green-100 text-sm md:text-base max-w-sm mx-auto leading-relaxed">
                    {item.desc}
                  </p>
                )}
              </div>

              {/* Links Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-center mb-6">
                  <div className="flex-1 h-px bg-white/20"></div>
                  <span className="px-4 text-white/70 text-sm font-medium">Links</span>
                  <div className="flex-1 h-px bg-white/20"></div>
                </div>
                
                {item.links && item.links.length > 0 ? (
                  <div className="space-y-3">
                    {item.links.map((linkItem, index) => (
                      <Link 
                        key={index}
                        href={linkItem.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block w-full"
                      >
                        <div className="bg-white hover:bg-gray-50 rounded-2xl p-4 md:p-5 transition-all duration-300 transform hover:scale-105 hover:shadow-xl border-2 border-transparent hover:border-yellow-400/50">
                          <div className="flex items-center justify-between">
                            <span className="text-[#254F1A] font-bold text-lg md:text-xl group-hover:text-[#1a3d14] transition-colors duration-200">
                              {linkItem.linktext}
                            </span>
                            <ExternalLink className="w-5 h-5 text-[#254F1A] group-hover:text-[#1a3d14] group-hover:scale-110 transition-all duration-200" />
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <TreePine className="w-8 h-8 text-white/50" />
                    </div>
                    <p className="text-white/70">No links added yet</p>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="mt-8 pt-6 border-t border-white/20 text-center">
                <p className="text-white/50 text-sm mb-4">
                  Powered by LinkTree
                </p>
                <Link 
                  href="/generate"
                  className="inline-flex items-center bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-[#254F1A] font-bold py-2 px-6 rounded-full transition-all duration-300 transform hover:scale-105 text-sm"
                >
                  <TreePine className="w-4 h-4 mr-2" />
                  Create Your Own
                </Link>
              </div>
            </div>
          </div>

          {/* Right Decoration - Hidden on mobile */}
          <div className="hidden lg:block">
            <div className="sticky top-8">
              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
                <div className="text-center">
                  <div className="w-20 h-20 bg-yellow-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TreePine className="w-10 h-10 text-yellow-300" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">Your Tree</h3>
                  <p className="text-green-100 text-sm">
                    Share this link to connect with your audience
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Stats Section */}
        <div className="lg:hidden mt-12 grid grid-cols-2 gap-4">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20 text-center">
            <div className="text-2xl font-bold text-yellow-300 mb-1">
              {item.links ? item.links.length : 0}
            </div>
            <div className="text-white/70 text-sm">Links</div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20 text-center">
            <div className="text-2xl font-bold text-yellow-300 mb-1">∞</div>
            <div className="text-white/70 text-sm">Connections</div>
          </div>
        </div>
      </div>
    </div>
  )
}