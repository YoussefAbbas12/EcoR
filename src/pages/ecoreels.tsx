import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, Heart, MessageCircle, Share2, Eye, User, Play } from "lucide-react";
import { Link } from "wouter";
import type { Video } from "../schema";

export default function EcoReels() {
  const [sortBy, setSortBy] = useState<string>("newest");

  const { data: videos, isLoading } = useQuery<Video[]>({
    queryKey: ["/api/videos"],
  });

  return (
    <div className="min-h-screen py-8 pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">فيديوهات بيئية ملهمة</h1>
            <p className="text-muted-foreground">شاهد وشارك محتوى إعادة التدوير بنمط TikTok</p>
          </div>
          <div className="flex gap-3">
            {videos && videos.length > 0 && (
              <Link href="/ecoreels/watch">
                <Button size="lg" className="rounded-full bg-gradient-to-r from-primary to-green-600">
                  <Play className="ml-2 h-5 w-5" />
                  شاهد الآن
                </Button>
              </Link>
            )}
            <Link href="/ecoreels/upload">
              <Button size="lg" variant="outline" className="rounded-full" data-testid="button-upload-video">
                <Plus className="ml-2 h-5 w-5" />
                ارفع فيديو
              </Button>
            </Link>
          </div>
        </div>

        {/* Sort Options */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-sm">
              {videos?.length || 0} فيديو
            </Badge>
          </div>
          <div className="w-48">
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger data-testid="select-sort">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">الأحدث</SelectItem>
                <SelectItem value="most-viewed">الأكثر مشاهدة</SelectItem>
                <SelectItem value="most-liked">الأكثر إعجاباً</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Videos Grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(12)].map((_, i) => (
              <Card key={i} className="overflow-hidden">
                <Skeleton className="aspect-[9/16] w-full" />
              </Card>
            ))}
          </div>
        ) : videos && videos.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {videos.map((video) => (
              <Link key={video.id} href={`/ecoreels/${video.id}`}>
                <Card
                  className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-all group"
                  data-testid={`card-video-${video.id}`}
                >
                  <div className="relative aspect-[9/16] overflow-hidden bg-muted">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    
                    {/* Play overlay */}
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="h-16 w-16 rounded-full bg-white/90 flex items-center justify-center">
                        <Play className="h-8 w-8 text-primary mr-1" />
                      </div>
                    </div>

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80"></div>

                    {/* User info at bottom */}
                    <div className="absolute bottom-0 right-0 left-0 p-3 text-white">
                      <div className="flex items-center gap-2 mb-2">
                        {video.userAvatar ? (
                          <img
                            src={video.userAvatar}
                            alt={video.userName}
                            className="h-6 w-6 rounded-full border-2 border-white"
                          />
                        ) : (
                          <div className="h-6 w-6 rounded-full bg-white/20 flex items-center justify-center border-2 border-white">
                            <User className="h-3 w-3" />
                          </div>
                        )}
                        <span className="text-xs font-semibold">{video.userName}</span>
                      </div>
                      <h3 className="text-sm font-medium line-clamp-2 mb-2">{video.title}</h3>

                      {/* Stats */}
                      <div className="flex items-center gap-3 text-xs">
                        <div className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          <span>{video.views}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Heart className="h-3 w-3" />
                          <span>{video.likes}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="h-16 w-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
                <Play className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">لا توجد فيديوهات</h3>
              <p className="text-muted-foreground mb-6">
                كن أول من يشارك محتوى ملهم عن إعادة التدوير.
              </p>
              <Link href="/ecoreels/upload">
                <Button data-testid="button-upload-first">
                  <Plus className="ml-2 h-4 w-4" />
                  ارفع أول فيديو
                </Button>
              </Link>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
