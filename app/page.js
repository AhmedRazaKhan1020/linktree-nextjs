// import Image from "next/image";
// import Navbar from "@/components/navbar";
// import Link from "next/link";


// export default function Home() {
//   return (
//     <>
//     <section className="bg-[#254F1A] h-160 pt-3">
//     <Navbar/>
//     <div className="flex pl-20 pt-20 gap-40">
//       <div className="m-2">
//         <p className="text-[#D2E823] text-6xl font-bold">Everything you<br/> are. In one,<br/> simple link in<br/> bio.</p>
//         <p className="text-white">Join 70M+ people using Linktree for their link in bio. One link to help<br/> you share everything you create, curate and sell from your Instagram,<br/> TikTok, Twitter, YouTube and other social media profiles.</p><br/>
//         {/* <div>
//           <button className="bg-[#D2E823] p-3 text-[#254F1A] font-bold rounded boeder-none shadow-3xl cursor-pointer hover:opacity-40">LET GENERATE</button></Link>
//         </div> */}
//       </div>
//       <div className="m2">
//         <img src="./Capture.JPG" alt="img" />
//       </div>
//     </div>
//     </section>
//     <section className="bg-[#E9C0E9] h-160 text-[#502273]">
//       <div className="flex pl-20 pt-20 gap-40">
//         <div>
//           <img src="./Capture2.JPG" alt="" />
//         </div>
//         <div className="mt-30 mr-5">
//           <h1 className="text-5xl font-bold">Create and customize</h1>
//           <h1 className="text-5xl font-bold">your Linktree in minutes</h1><br/>
//           <p className="text-black">Connect your TikTok, Instagram, Twitter, website, store, videos, music, podcast,</p>
//           <p className="text-black">and more. It all comes together in a link in bio landing page designed to convert.</p><br/><br/>
//           <Link href={"./generate"}><button className="p-3 pl-7 pr-7 rounded-4xl hover:opacity-60 cursor-pointer bg-[#502273] text-white">Get Start Free</button></Link>
//         </div>
//       </div>
//     </section>
//      <section className="bg-[#780016] h-160">
//     <div className="flex pl-20 pt-20 ">
//       <div className="m-2 pt-30">
//         <p className="text-[#E9C0E9] text-5xl font-bold">Share your Linktree from<br/> your Instagram, TikTok,<br/> Twitter and other bios</p><br/>
//         <p className="text-white">Add your unique Linktree URL to all the platforms and places you find your audience. <br/>Then use your QR code to drive your offline traffic online.</p><br/>
//        <div>
//          <Link href={"./generate"}><button className="p-3 pl-7 pr-7 rounded-4xl hover:opacity-60 cursor-pointer bg-[#E9C0E9] text-black">Get Start Free</button></Link>
//        </div>
//       </div>
//       <div className="m-2">
//         <img src="./Capture3.JPG" alt="img" />
//       </div>
  
//     </div>
//     </section>

//     </>
//   );
// }
import Navbar from '/components/Navbar'
import Link from 'next/link'
import { TreePine, Sparkles, Globe, Share2, Users, Zap, ArrowRight, Star, CheckCircle } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* <Navbar /> */}
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 bg-[#254F1A] rounded-full blur-3xl"></div>
          <div className="absolute top-40 right-20 w-24 h-24 bg-yellow-400 rounded-full blur-2xl"></div>
          <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-blue-400 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 py-12 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            
            {/* Left Content */}
            <div className="text-center lg:text-left order-2 lg:order-1">
              <div className="inline-flex items-center bg-[#254F1A]/10 rounded-full px-4 py-2 mb-6">
                <Star className="w-4 h-4 text-[#254F1A] mr-2" />
                <span className="text-[#254F1A] font-medium text-sm">Trusted by 70M+ creators</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-800 mb-6 leading-tight">
                Everything you
                <span className="block text-[#254F1A]">are. In one,</span>
                <span className="block">simple link in</span>
                <span className="block text-[#254F1A]">bio.</span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Join 70M+ people using LinkTree for their link in bio. One link to help 
                you share everything you create, curate and sell from your Instagram, 
                TikTok, Twitter, YouTube and other social media profiles.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/generate">
                  <button className="group bg-[#254F1A] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#1a3d14] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center">
                    
                    Get Started Free
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                </Link>
                <button className="bg-white text-[#254F1A] px-8 py-4 rounded-full font-semibold border-2 border-[#254F1A] hover:bg-[#254F1A] hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl">
                  Watch Demo
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-gray-200">
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-[#254F1A] mb-1">70M+</div>
                  <div className="text-gray-600 text-sm">Active Users</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-[#254F1A] mb-1">1B+</div>
                  <div className="text-gray-600 text-sm">Links Clicked</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-[#254F1A] mb-1">99.9%</div>
                  <div className="text-gray-600 text-sm">Uptime</div>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="order-1 lg:order-2 flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-[#254F1A] to-yellow-400 rounded-3xl blur-2xl opacity-20 transform rotate-6"></div>
                <div className="relative bg-white rounded-3xl p-8 shadow-2xl border border-gray-100 max-w-sm mx-auto">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-[#254F1A] rounded-full mx-auto mb-4 flex items-center justify-center">
                      <TreePine className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="font-bold text-xl text-gray-800 mb-2">@yourhandle</h3>
                    <p className="text-gray-600 text-sm mb-6">Your bio description here</p>
                    <div className="space-y-3">
                      {['Instagram', 'TikTok', 'YouTube', 'Website'].map((platform, index) => (
                        <div key={index} className="bg-gray-100 hover:bg-[#254F1A] hover:text-white rounded-full py-3 px-4 transition-all duration-300 cursor-pointer">
                          <span className="font-medium">{platform}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            
            {/* Left Image */}
            <div className="order-2 lg:order-1 flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-3xl blur-2xl opacity-20 transform -rotate-6"></div>
                <div className="relative bg-white rounded-3xl p-8 shadow-2xl border border-gray-100 max-w-md mx-auto">
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-purple-100 rounded-2xl p-4 text-center">
                      <Globe className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                      <span className="text-sm font-medium text-purple-800">Website</span>
                    </div>
                    <div className="bg-pink-100 rounded-2xl p-4 text-center">
                      <Share2 className="w-8 h-8 text-pink-600 mx-auto mb-2" />
                      <span className="text-sm font-medium text-pink-800">Social</span>
                    </div>
                    <div className="bg-blue-100 rounded-2xl p-4 text-center">
                      <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                      <span className="text-sm font-medium text-blue-800">Community</span>
                    </div>
                    <div className="bg-green-100 rounded-2xl p-4 text-center">
                      <Zap className="w-8 h-8 text-green-600 mx-auto mb-2" />
                      <span className="text-sm font-medium text-green-800">Store</span>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-gray-800 mb-2">All Connected</div>
                    <div className="text-gray-600 text-sm">One link, infinite possibilities</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="text-center lg:text-left order-1 lg:order-2">
              <div className="inline-flex items-center bg-purple-100 rounded-full px-4 py-2 mb-6">
                
                <span className="text-purple-800 font-medium text-sm">Customize Everything</span>
              </div>
              
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6 leading-tight">
                Create and customize
                <span className="block text-purple-600">your LinkTree in</span>
                <span className="block">minutes</span>
              </h2>
              
              <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Connect your TikTok, Instagram, Twitter, website, store, videos, music, podcast, 
                and more. It all comes together in a link in bio landing page designed to convert.
              </p>

              {/* Feature List */}
              <div className="space-y-4 mb-8">
                {[
                  'Unlimited links and customization',
                  'Analytics and insights',
                  'Mobile-optimized design',
                  'No coding required'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center justify-center lg:justify-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
              
              <Link href="/generate">
                <button className="group bg-purple-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center lg:justify-start mx-auto lg:mx-0 w-fit">
                  Get Started Free
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Share Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-red-50 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center bg-red-100 rounded-full px-4 py-2 mb-6">
                <Share2 className="w-4 h-4 text-red-600 mr-2" />
                <span className="text-red-800 font-medium text-sm">Share Everywhere</span>
              </div>
              
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6 leading-tight">
                Share your LinkTree from
                <span className="block text-red-600">your Instagram, TikTok,</span>
                <span className="block">Twitter and other bios</span>
              </h2>
              
              <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Add your unique LinkTree URL to all the platforms and places you find your audience. 
                Then use your QR code to drive your offline traffic online.
              </p>

              {/* Platform Icons */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
                {['Instagram', 'TikTok', 'Twitter', 'YouTube', 'Snapchat', 'LinkedIn'].map((platform, index) => (
                  <div key={index} className="bg-white rounded-full p-3 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:scale-110">
                    <div className="w-8 h-8 bg-gradient-to-r from-red-400 to-orange-400 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">{platform[0]}</span>
                    </div>
                  </div>
                ))}
              </div>
              
              <Link href="/generate">
                <button className="group bg-red-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-red-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center lg:justify-start mx-auto lg:mx-0 w-fit">
                  Get Started Free
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </Link>
            </div>

            {/* Right Image */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-red-400 to-orange-400 rounded-3xl blur-2xl opacity-20 transform rotate-6"></div>
                <div className="relative bg-white rounded-3xl p-8 shadow-2xl border border-gray-100 max-w-sm mx-auto">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-orange-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <Share2 className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-bold text-lg text-gray-800 mb-2">Share Your Link</h3>
                    <p className="text-gray-600 text-sm">linktr.ee/yourhandle</p>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-xl p-3 flex items-center">
                      <div className="w-8 h-8 bg-pink-500 rounded-full mr-3"></div>
                      <span className="font-medium text-gray-800">Instagram Bio</span>
                    </div>
                    <div className="bg-gradient-to-r from-blue-100 to-cyan-100 rounded-xl p-3 flex items-center">
                      <div className="w-8 h-8 bg-blue-500 rounded-full mr-3"></div>
                      <span className="font-medium text-gray-800">Twitter Bio</span>
                    </div>
                    <div className="bg-gradient-to-r from-red-100 to-pink-100 rounded-xl p-3 flex items-center">
                      <div className="w-8 h-8 bg-red-500 rounded-full mr-3"></div>
                      <span className="font-medium text-gray-800">TikTok Bio</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-r from-[#254F1A] to-[#1a3d14]">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              Ready to grow your audience?
            </h2>
            <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
              Join millions of creators who trust LinkTree to connect their audience to all their content.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/generate">
                <button className="group bg-yellow-400 text-[#254F1A] px-8 py-4 rounded-full font-bold hover:bg-yellow-300 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center">
                  <TreePine className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform duration-300" />
                  Create Your LinkTree
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </Link>
              <Link href="/bittree">
                <button className="bg-transparent text-white px-8 py-4 rounded-full font-semibold border-2 border-white hover:bg-white hover:text-[#254F1A] transition-all duration-300">
                  Find Existing LinkTree
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center mb-4">
                <TreePine className="w-8 h-8 text-yellow-400 mr-2" />
                <span className="text-2xl font-bold">LinkTree</span>
              </div>
              <p className="text-gray-400 mb-4 max-w-md">
                The only link in bio tool you'll ever need. Connect your audience to all your content with one simple link.
              </p>
              <div className="flex space-x-4">
                {['Twitter', 'Instagram', 'LinkedIn', 'YouTube'].map((platform, index) => (
                  <div key={index} className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors duration-200 cursor-pointer">
                    <span className="text-xs font-bold">{platform[0]}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors duration-200">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-200">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-200">Templates</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-200">Analytics</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors duration-200">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-200">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-200">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-200">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 LinkTree. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}