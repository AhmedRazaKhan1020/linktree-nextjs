
// "use client"
// import React, { useState } from 'react'
// import { ToastContainer, toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import { useSearchParams } from 'next/navigation';
// import Link from 'next/link';
// import Navbar from '@/components/navbar';

// const Generate = () => {


//   const searchParams = useSearchParams()

//   // const [link, setlink] = useState("")
//   // const [linktext, setlinktext] = useState("")
//   const [links, setLinks] = useState([{link: "", linktext: ""}])
//   const [handle, sethandle] = useState(searchParams.get('handle'))
//   const [pic, setpic] = useState("")
//   const [desc, setdesc] = useState("")
//   const [url, seturl] = useState("")

//   const handleChange = (index, link, linktext) => { 
//     setLinks((initialLinks)=>{
//       return initialLinks.map((item, i)=>{
//         if (i==index){
//           return {link, linktext}
//         }
//         else {
//           return item
//         }
//       })
//     })
//    }

//    const addLink = () => { 
//     setLinks(links.concat([{link: "", linktext: ""}]))
//     }

//   const submitLinks = async () => {
//     const myHeaders = new Headers();
//     myHeaders.append("Content-Type", "application/json");

//     const raw = JSON.stringify({
//       "links": links, 
//       "handle": handle,
//       "pic": pic,
//       "desc": desc
//     });

//     console.log(raw)

//     const requestOptions = {
//       method: "POST",
//       headers: myHeaders,
//       body: raw,
//       redirect: "follow"
//     };

//    const r = await fetch("http://localhost:3000/api/add", requestOptions)
//    const result = await r.json()
//    if(result.success){ 
//      toast.success(result.message)
//      setLinks([])
//      setpic("")
//      sethandle("")
//     }
//     else{
//       toast.error(result.message)
//     }




//   }



//   return (
//     <>
//     {/* <Navbar/>
//     <div className='bg-[#E9C0E9] min-h-screen grid grid-cols-2'>

//     </div> */}
//     <section className='bg-[#254F1A] text-white pt-2'>
//     <Navbar/>

//       <div className='flex gap-25 mt-3 '>

//            <div className=" pt-5 rounded pl-3 ml-6 m-0">
//         <div className=''>
//           <h1 className='font-bold text-3xl pl-25'>Create your Bittree</h1><br/>
//           <div className="item">

//             <h2 className='font-semibold text-xl'>Step 1: Claim your Handle</h2>
//             <div className='mx-4'>
//               <input value={handle || ""} onChange={e=>{sethandle(e.target.value)}} className='px-4 py-2 my-2 focus:outline-white rounded-full border-2 border-white'
//                 type="text" placeholder='Choose a Handle' />
//             </div>
//           </div>
//           <div className="item">
//             <h2 className='font-semibold text-xl'>Step 2: Add Links</h2>
//             {links && links.map((item, index)=>{
//               return <div key={index} className='mx-4'>
//               <input value={item.linktext || ""} onChange={e=>{handleChange(index, item.link, e.target.value)}} className='px-4 py-2 my-2 focus:outline-white rounded-full border-2 border-white' type="text" placeholder='Enter link text ' />
//               <input value={item.link || ""} onChange={e=>{handleChange(index, e.target.value, item.linktext)}} className='px-4 py-2 mx-2 my-2 focus:outline-white rounded-full border-2 border-white'
//                 type="text" placeholder='Enter link' />
//             </div>
//             })}
//               <button onClick={()=> addLink()} className='p-5 py-2 mx-2 font-bold rounded-3xl'>+ Add Link</button>
//           </div>

//           <div className="item">
//             <h2 className='font-semibold text-xl'>Step 3: Add Picture and Description</h2>
//             <div className='mx-4 flex flex-col'>
//               <input value={pic || ""} onChange={e=>{setpic(e.target.value)}} className='px-4 py-2 mx-2 my-2 focus:outline-white rounded-full border-2 border-white' type="text" placeholder='Enter link to your Picture' />
//               <input value={desc || ""} onChange={e=>{setdesc(e.target.value)}} className='border-2 border-white px-4 py-2 mx-2 my-2 focus:outline-white rounded-full' type="text" placeholder='Enter description' />
//              <Link href={"./bittree"}><button disabled={pic == "" || handle=="" || links[0].linktext == ""} onClick={()=>{submitLinks()}} className='disabled:bg-slate-500 p-5 py-2 mx-2 w-fit my-5 bg-white text-white font-bold rounded-3xl'>Create your BitTree</button> </Link>
//               {/* <button className='disabled:bg-slate-500 p-5 py-2 mx-2 w-fit my-5 bg-white text-white font-bold rounded-3xl'>My BitTree</button> */}

//             </div>
//           </div>
//         </div>
//       <ToastContainer />
//         </div>
//         <div className='border-none'><img src={"./Capture8.png"} alt="" width={550} height={100}/></div>
//       </div>
//     </section>
//     </>
//   )
// }

// export default Generate


'use client'
import React, { useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Navbar from '/components/Navbar';
import { Plus, Link as LinkIcon, User, Image, FileText, Sparkles } from 'lucide-react';

const Generate = () => {
  const searchParams = useSearchParams()

  const [links, setLinks] = useState([{ link: "", linktext: "" }])
  const [handle, sethandle] = useState(searchParams.get('handle') || "")
  const [pic, setpic] = useState("")
  const [desc, setdesc] = useState("")

  const handleChange = (index, link, linktext) => {
    setLinks((initialLinks) => {
      return initialLinks.map((item, i) => {
        if (i == index) {
          return { link, linktext }
        }
        else {
          return item
        }
      })
    })
  }

  const addLink = () => {
    setLinks(links.concat([{ link: "", linktext: "" }]))
  }

  const submitLinks = async () => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      "links": links,
      "handle": handle,
      "pic": pic,
      "desc": desc
    });

    console.log(raw)

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow"
    };

    try {
      const r = await fetch("http://localhost:3000/api/add", requestOptions)
      const result = await r.json()
      if (result.success) {
        toast.success(result.message)
        setLinks([{ link: "", linktext: "" }])
        setpic("")
        sethandle("")
        setdesc("")
      }
      else {
        toast.error(result.message)
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again.")
    }
  }

  const isFormValid = pic !== "" && handle !== "" && links[0].linktext !== "" && links[0].link !== ""

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-[#254F1A] via-[#2d5a1f] to-[#1a3d14] pt-2">
        <Navbar />

        {/* Hero Section */}
        <div className="container mx-auto px-4 py-8 lg:py-12">
          <div className="text-center mb-8 lg:mb-12">
            <div className="flex items-center justify-center mb-4">

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
                Create Your BitTree
              </h1>

            </div>
            <p className="text-lg md:text-xl text-green-100 max-w-2xl mx-auto">
              Build your personalized link tree in just a few simple steps
            </p>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">

            {/* Form Section */}
            <div className="order-2 lg:order-1">
              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 md:p-8 border border-white/20 shadow-2xl">

                {/* Step 1: Handle */}
                <div className="mb-8">
                  <div className="flex items-center mb-4">
                    <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-[#254F1A] font-bold mr-3">
                      1
                    </div>
                    <User className="w-5 h-5 text-white mr-2" />
                    <h2 className="text-xl md:text-2xl font-semibold text-white">Claim Your Handle</h2>
                  </div>
                  <div className="ml-11">
                    <input
                      value={handle || ""}
                      onChange={e => { sethandle(e.target.value) }}
                      className="w-full px-6 py-3 bg-white/90 backdrop-blur-sm rounded-full border-2 border-transparent focus:border-yellow-400 focus:outline-none transition-all duration-300 text-gray-800 placeholder-gray-500"
                      type="text"
                      placeholder="Choose your unique handle"
                    />
                  </div>
                </div>

                {/* Step 2: Links */}
                <div className="mb-8">
                  <div className="flex items-center mb-4">
                    <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-[#254F1A] font-bold mr-3">
                      2
                    </div>
                    <LinkIcon className="w-5 h-5 text-white mr-2" />
                    <h2 className="text-xl md:text-2xl font-semibold text-white">Add Your Links</h2>
                  </div>
                  <div className="ml-11 space-y-4">
                    {links && links.map((item, index) => {
                      return (
                        <div key={index} className="space-y-3">
                          <input
                            value={item.linktext || ""}
                            onChange={e => { handleChange(index, item.link, e.target.value) }}
                            className="w-full px-6 py-3 bg-white/90 backdrop-blur-sm rounded-full border-2 border-transparent focus:border-yellow-400 focus:outline-none transition-all duration-300 text-gray-800 placeholder-gray-500"
                            type="text"
                            placeholder="Link title (e.g., My Instagram)"
                          />
                          <input
                            value={item.link || ""}
                            onChange={e => { handleChange(index, e.target.value, item.linktext) }}
                            className="w-full px-6 py-3 bg-white/90 backdrop-blur-sm rounded-full border-2 border-transparent focus:border-yellow-400 focus:outline-none transition-all duration-300 text-gray-800 placeholder-gray-500"
                            type="text"
                            placeholder="https://your-link.com"
                          />
                          {index > 0 && (
                            <div className="border-b border-white/20 pb-4"></div>
                          )}
                        </div>
                      )
                    })}
                    <button
                      onClick={() => addLink()}
                      className="flex items-center justify-center w-full py-3 px-6 bg-white/20 hover:bg-white/30 rounded-full border-2 border-dashed border-white/40 hover:border-white/60 transition-all duration-300 text-white font-semibold group"
                    >
                      <Plus className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-200" />
                      Add Another Link
                    </button>
                  </div>
                </div>

                {/* Step 3: Profile */}
                <div className="mb-8">
                  <div className="flex items-center mb-4">
                    <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-[#254F1A] font-bold mr-3">
                      3
                    </div>
                    <Image className="w-5 h-5 text-white mr-2" />
                    <h2 className="text-xl md:text-2xl font-semibold text-white">Profile Details</h2>
                  </div>
                  <div className="ml-11 space-y-4">
                    <input
                      value={pic || ""}
                      onChange={e => { setpic(e.target.value) }}
                      className="w-full px-6 py-3 bg-white/90 backdrop-blur-sm rounded-full border-2 border-transparent focus:border-yellow-400 focus:outline-none transition-all duration-300 text-gray-800 placeholder-gray-500"
                      type="text"
                      placeholder="Profile picture URL"
                    />
                    <textarea
                      value={desc || ""}
                      onChange={e => { setdesc(e.target.value) }}
                      className="w-full px-6 py-3 bg-white/90 backdrop-blur-sm rounded-2xl border-2 border-transparent focus:border-yellow-400 focus:outline-none transition-all duration-300 text-gray-800 placeholder-gray-500 resize-none h-24"
                      placeholder="Tell people about yourself..."
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <div className="ml-11">
                  <Link href={isFormValid ? "./bittree" : "#"}>
                    <button
                      disabled={!isFormValid}
                      onClick={() => { if (isFormValid) submitLinks() }}
                      className="w-full disabled:opacity-50 disabled:cursor-not-allowed bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-[#254F1A] font-bold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-xl disabled:hover:scale-100 disabled:hover:shadow-none"
                    >
                      {isFormValid ? "Create Your BitTree ✨" : "Complete All Fields"}
                    </button>
                  </Link>
                </div>
              </div>
            </div>

            {/* Preview/Image Section */}
            <div className="order-1 lg:order-2">
              <div className="sticky top-8">
                <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 md:p-8 border border-white/20 shadow-2xl">
                  <h3 className="text-2xl font-bold text-white mb-6 text-center">Live Preview</h3>

                  {/* Mock Phone Preview */}
                  <div className="bg-gray-900 rounded-[2.5rem] p-4 mx-auto max-w-sm">
                    <div className="bg-white rounded-[2rem] p-6 h-[500px] overflow-y-auto">
                      <div className="text-center">
                        {pic ? (
                          <img src={pic} alt="Profile" className="w-20 h-20 rounded-full mx-auto mb-4 object-cover" />
                        ) : (
                          <div className="w-20 h-20 rounded-full mx-auto mb-4 bg-gray-200 flex items-center justify-center">
                            <User className="w-8 h-8 text-gray-400" />
                          </div>
                        )}
                        <h4 className="font-bold text-lg text-gray-800 mb-2">
                          @{handle || "yourhandle"}
                        </h4>
                        <p className="text-gray-600 text-sm mb-6">
                          {desc || "Your description will appear here..."}
                        </p>
                        <div className="space-y-3">
                          {links.map((item, index) => (
                            <div key={index} className="bg-gray-100 rounded-full py-3 px-4">
                              <span className="text-gray-800 font-medium">
                                {item.linktext || `Link ${index + 1}`}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <ToastContainer
          position="bottom-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="dark"
        />
      </div>
    </>
  )
}

export default Generate