"use client"

import { Play, X, Volume2 } from "lucide-react"
import { useState } from "react"

export function VideoShowcase() {
  const videos = [
    {
      id: 1,
      title: "Luxury Villa Tour",
      thumbnail: "/modern-luxury-villa-exterior-with-pool.jpg",
      duration: "3:45",
      views: "12.5K",
      featured: true,
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    },
    {
      id: 2,
      title: "Penthouse Overview",
      thumbnail: "/penthouse-modern-apartment-city-view.jpg",
      duration: "2:30",
      views: "8.3K",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    },
    {
      id: 3,
      title: "Beachfront Living",
      thumbnail: "/beachfront-property-ocean-view-luxury-home.jpg",
      duration: "4:15",
      views: "15.2K",
      featured: true,
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    },
    {
      id: 4,
      title: "Smart Home Tech",
      thumbnail: "/smart-home-modern-estate-technology-integrated.jpg",
      duration: "3:00",
      views: "9.7K",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    },
  ]

  const [activeVideo, setActiveVideo] = useState(null)

  return (
    <>
      <section className="relative py-20 px-6">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="mb-12 text-center animate-fade-up">
            <div className="inline-block px-4 py-2 bg-purple-500/20 border border-purple-500/50 rounded-full mb-4 animate-bounce-in">
              <span className="text-purple-300 text-sm font-semibold">Video Tours</span>
            </div>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-4">Property Tours & Videos</h3>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Experience immersive 3D tours and virtual walkthroughs of our premium properties
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {videos
              .filter((v) => v.featured)
              .map((video, index) => (
                <div
                  key={video.id}
                  className="group relative rounded-3xl overflow-hidden animate-fade-up"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/30 to-emerald-500/30 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition duration-500 z-0"></div>

                  <div className="relative bg-slate-800/80 backdrop-blur border border-purple-500/30 rounded-3xl overflow-hidden group-hover:border-purple-400/60 transition duration-300 h-80">
                    <img
                      src={video.thumbnail || "/placeholder.svg"}
                      alt={video.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>

                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
                      <button
                        onClick={() => setActiveVideo(video.id)}
                        className="w-20 h-20 bg-white/20 backdrop-blur border-2 border-white rounded-full flex items-center justify-center hover:bg-white/40 hover:scale-110 transition group-hover:animate-pulse"
                      >
                        <Play size={32} className="text-white fill-white ml-1" />
                      </button>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h4 className="text-2xl font-bold text-white mb-2">{video.title}</h4>
                      <div className="flex items-center gap-4 text-sm text-slate-300">
                        <span className="flex items-center gap-1">
                          <Volume2 size={16} />
                          {video.duration}
                        </span>
                        <span>{video.views} views</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {videos.map((video) => (
              <div
                key={video.id}
                className="group relative rounded-xl overflow-hidden cursor-pointer animate-fade-up hover:scale-105 transition duration-300"
                onClick={() => setActiveVideo(video.id)}
              >
                <div className="relative bg-slate-800/60 backdrop-blur border border-purple-500/20 rounded-xl overflow-hidden h-40">
                  <img
                    src={video.thumbnail || "/placeholder.svg"}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
                    <button className="w-12 h-12 bg-white/30 backdrop-blur rounded-full flex items-center justify-center hover:bg-white/50 transition">
                      <Play size={20} className="text-white fill-white ml-0.5" />
                    </button>
                  </div>

                  <div className="absolute bottom-2 right-2 px-2 py-1 bg-slate-900/80 backdrop-blur rounded text-xs text-white font-semibold">
                    {video.duration}
                  </div>
                </div>
                <p className="text-slate-300 text-sm font-medium mt-2 group-hover:text-emerald-400 transition">
                  {video.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {activeVideo && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur flex items-center justify-center p-4 animate-fade-up">
          <div className="w-full max-w-4xl relative">
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute -top-12 right-0 text-white hover:text-emerald-400 transition"
            >
              <X size={32} />
            </button>

            <div className="relative w-full bg-black rounded-2xl overflow-hidden aspect-video">
              <iframe
                width="100%"
                height="100%"
                src={`${videos.find((v) => v.id === activeVideo)?.videoUrl}?autoplay=1`}
                title="Property Tour Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="rounded-2xl"
              ></iframe>
            </div>

            <div className="mt-6">
              <h3 className="text-2xl font-bold text-white">{videos.find((v) => v.id === activeVideo)?.title}</h3>
              <p className="text-slate-400 mt-2">
                {videos.find((v) => v.id === activeVideo)?.views} views ·{" "}
                {videos.find((v) => v.id === activeVideo)?.duration}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
