import { useState, useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Heart, MessageCircle, Share2, Play, Pause, User, ArrowRight, Volume2, VolumeX } from "lucide-react";
import { Link, useLocation } from "wouter";
import ReactPlayer from "react-player";
import type { Video } from "../schema";

export default function VideoPlayer() {
  const [, setLocation] = useLocation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [likedVideos, setLikedVideos] = useState<Set<string>>(new Set());
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRefs = useRef<(ReactPlayer | null)[]>([]);

  const { data: videos } = useQuery<Video[]>({
    queryKey: ["/api/videos"],
  });

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (!videos) return;
      
      e.preventDefault();
      if (e.deltaY > 50 && currentIndex < videos.length - 1) {
        setCurrentIndex(currentIndex + 1);
        setIsPlaying(true);
      } else if (e.deltaY < -50 && currentIndex > 0) {
        setCurrentIndex(currentIndex - 1);
        setIsPlaying(true);
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("wheel", handleWheel, { passive: false });
    }

    return () => {
      if (container) {
        container.removeEventListener("wheel", handleWheel);
      }
    };
  }, [currentIndex, videos]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!videos) return;
      
      if (e.key === "ArrowDown" && currentIndex < videos.length - 1) {
        setCurrentIndex(currentIndex + 1);
        setIsPlaying(true);
      } else if (e.key === "ArrowUp" && currentIndex > 0) {
        setCurrentIndex(currentIndex - 1);
        setIsPlaying(true);
      } else if (e.key === " ") {
        e.preventDefault();
        setIsPlaying(!isPlaying);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, isPlaying, videos]);

  const handleLike = (videoId: string) => {
    setLikedVideos((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(videoId)) {
        newSet.delete(videoId);
      } else {
        newSet.add(videoId);
      }
      return newSet;
    });
  };

  if (!videos || videos.length === 0) {
    return (
      <div className="fixed inset-0 bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">لا توجد فيديوهات</h2>
          <Link href="/ecoreels">
            <Button>
              <ArrowRight className="ml-2 h-4 w-4" />
              العودة
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const currentVideo = videos[currentIndex];

  return (
    <div ref={containerRef} className="fixed inset-0 bg-black overflow-hidden">
      <Button
        variant="ghost"
        className="absolute top-4 right-4 z-50 text-white hover:bg-white/20"
        onClick={() => setLocation("/ecoreels")}
      >
        <ArrowRight className="ml-2 h-4 w-4" />
        رجوع
      </Button>

      <div className="relative w-full h-full flex items-center justify-center">
        <div className="relative w-full h-full max-w-md mx-auto">
          <ReactPlayer
            ref={(ref) => (playerRefs.current[currentIndex] = ref)}
            url={currentVideo.videoUrl}
            playing={isPlaying}
            muted={isMuted}
            loop
            width="100%"
            height="100%"
            style={{ backgroundColor: "#000" }}
            config={{
              youtube: {
                playerVars: { showinfo: 0, controls: 0 },
              },
            }}
          />

          <div
            className="absolute inset-0 z-10"
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {!isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-20 w-20 rounded-full bg-white/90 flex items-center justify-center">
                  <Play className="h-10 w-10 text-black mr-1" />
                </div>
              </div>
            )}
          </div>

          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 pointer-events-none" />

          <motion.div 
            className="absolute bottom-20 right-0 left-0 p-6 text-white z-20 pointer-events-none"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="pointer-events-auto">
              <motion.div 
                className="flex items-center gap-3 mb-3"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                {currentVideo.userAvatar ? (
                  <motion.img
                    src={currentVideo.userAvatar}
                    alt={currentVideo.userName}
                    className="h-12 w-12 rounded-full border-2 border-white"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  />
                ) : (
                  <motion.div 
                    className="h-12 w-12 rounded-full bg-white/20 flex items-center justify-center border-2 border-white"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <User className="h-6 w-6" />
                  </motion.div>
                )}
                <div>
                  <p className="font-bold text-lg">{currentVideo.userName}</p>
                  <p className="text-sm opacity-90">صانع محتوى بيئي</p>
                </div>
              </motion.div>

              <motion.h2 
                className="text-xl font-bold mb-2"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                {currentVideo.title}
              </motion.h2>
              <motion.p 
                className="text-sm opacity-90 mb-4 line-clamp-2"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                {currentVideo.description}
              </motion.p>

              <motion.div 
                className="flex items-center gap-6 text-sm"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.7 }}
              >
                <div className="flex items-center gap-2">
                  <Play className="h-4 w-4" />
                  <span>{currentVideo.views.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Heart className="h-4 w-4" />
                  <span>
                    {(currentVideo.likes + (likedVideos.has(currentVideo.id) ? 1 : 0)).toLocaleString()}
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div 
            className="absolute left-4 bottom-32 z-20 flex flex-col gap-6"
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <motion.button
              onClick={() => handleLike(currentVideo.id)}
              className="flex flex-col items-center gap-1 text-white"
              whileTap={{ scale: 0.85 }}
              whileHover={{ scale: 1.1 }}
            >
              <motion.div
                className={`h-12 w-12 rounded-full flex items-center justify-center ${
                  likedVideos.has(currentVideo.id)
                    ? "bg-red-500"
                    : "bg-white/20 hover:bg-white/30"
                }`}
                animate={likedVideos.has(currentVideo.id) ? {
                  scale: [1, 1.3, 1],
                  rotate: [0, -10, 10, 0]
                } : {}}
                transition={{ duration: 0.5 }}
              >
                <Heart
                  className={`h-6 w-6 ${
                    likedVideos.has(currentVideo.id) ? "fill-white" : ""
                  }`}
                />
              </motion.div>
              <span className="text-xs">إعجاب</span>
            </motion.button>

            <motion.button 
              className="flex flex-col items-center gap-1 text-white"
              whileTap={{ scale: 0.85 }}
              whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
            >
              <div className="h-12 w-12 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center">
                <MessageCircle className="h-6 w-6" />
              </div>
              <span className="text-xs">تعليق</span>
            </motion.button>

            <motion.button 
              className="flex flex-col items-center gap-1 text-white"
              whileTap={{ scale: 0.85 }}
              whileHover={{ scale: 1.1 }}
            >
              <div className="h-12 w-12 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center">
                <Share2 className="h-6 w-6" />
              </div>
              <span className="text-xs">مشاركة</span>
            </motion.button>

            <motion.button
              onClick={() => setIsMuted(!isMuted)}
              className="flex flex-col items-center gap-1 text-white"
              whileTap={{ scale: 0.85 }}
              whileHover={{ scale: 1.1 }}
            >
              <motion.div 
                className="h-12 w-12 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center"
                animate={!isMuted ? { rotate: [0, -15, 15, 0] } : {}}
                transition={{ duration: 0.5, repeat: isMuted ? 0 : Infinity, repeatDelay: 2 }}
              >
                {isMuted ? <VolumeX className="h-6 w-6" /> : <Volume2 className="h-6 w-6" />}
              </motion.div>
              <span className="text-xs">صوت</span>
            </motion.button>
          </motion.div>

          {currentIndex > 0 && (
            <Button
              variant="ghost"
              className="absolute top-1/2 right-1/2 translate-x-1/2 -translate-y-full mb-4 text-white hover:bg-white/20 z-20"
              onClick={() => {
                setCurrentIndex(currentIndex - 1);
                setIsPlaying(true);
              }}
            >
              ↑ السابق
            </Button>
          )}

          {currentIndex < videos.length - 1 && (
            <Button
              variant="ghost"
              className="absolute bottom-1/2 right-1/2 translate-x-1/2 translate-y-full mt-4 text-white hover:bg-white/20 z-20"
              onClick={() => {
                setCurrentIndex(currentIndex + 1);
                setIsPlaying(true);
              }}
            >
              التالي ↓
            </Button>
          )}
        </div>
      </div>

      <div className="absolute top-4 left-4 z-50">
        <Badge className="text-sm bg-white/20 text-white backdrop-blur-sm">
          {currentIndex + 1} / {videos.length}
        </Badge>
      </div>
    </div>
  );
}
