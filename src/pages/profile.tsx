import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { Leaf, Package, Video as VideoIcon, TrendingUp, User as UserIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { User, Material, Craft, Video } from "../schema";

export default function Profile() {
  const { data: user, isLoading: userLoading } = useQuery<User>({
    queryKey: ["/api/users/current"],
  });

  const { data: myMaterials } = useQuery<Material[]>({
    queryKey: ["/api/materials/my"],
  });

  const { data: myCrafts } = useQuery<Craft[]>({
    queryKey: ["/api/crafts/my"],
  });

  const { data: myVideos } = useQuery<Video[]>({
    queryKey: ["/api/videos/my"],
  });

  if (userLoading) {
    return (
      <div className="min-h-screen py-8 pt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="p-8">
            <div className="flex items-center gap-6 mb-8">
              <Skeleton className="h-24 w-24 rounded-full" />
              <div className="flex-1 space-y-3">
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-4 w-64" />
              </div>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  const stats = [
    {
      label: "نقاط بيئية",
      value: user?.ecoPoints || 0,
      icon: Leaf,
      color: "text-primary"
    },
    {
      label: "مواد معروضة",
      value: myMaterials?.length || 0,
      icon: Package,
      color: "text-chart-2"
    },
    {
      label: "منتجات مُصنّعة",
      value: myCrafts?.length || 0,
      icon: TrendingUp,
      color: "text-chart-3"
    },
    {
      label: "فيديوهات",
      value: myVideos?.length || 0,
      icon: VideoIcon,
      color: "text-chart-4"
    }
  ];

  return (
    <div className="min-h-screen py-8 pt-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <Card className="p-8 mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <Avatar className="h-24 w-24">
              <AvatarImage src={user?.avatar} alt={user?.username} />
              <AvatarFallback className="text-2xl bg-primary text-primary-foreground">
                {user?.username?.charAt(0).toUpperCase() || <UserIcon className="h-12 w-12" />}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1">
              <h1 className="text-3xl font-bold text-foreground mb-2">
                {user?.username || "مستخدم"}
              </h1>
              <p className="text-muted-foreground mb-4">{user?.email}</p>
              <Badge className="bg-primary text-primary-foreground gap-1.5 px-4 py-1.5">
                <Leaf className="h-4 w-4" />
                <span className="font-semibold">{user?.ecoPoints || 0} نقطة بيئية</span>
              </Badge>
            </div>
          </div>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6 text-center hover-elevate transition-all">
              <stat.icon className={`h-8 w-8 mx-auto mb-3 ${stat.color}`} />
              <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </Card>
          ))}
        </div>

        {/* Activity Tabs */}
        <Card className="p-6">
          <Tabs defaultValue="materials" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="materials" data-testid="tab-materials">
                موادي ({myMaterials?.length || 0})
              </TabsTrigger>
              <TabsTrigger value="crafts" data-testid="tab-crafts">
                منتجاتي ({myCrafts?.length || 0})
              </TabsTrigger>
              <TabsTrigger value="videos" data-testid="tab-videos">
                فيديوهاتي ({myVideos?.length || 0})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="materials" className="mt-6">
              {myMaterials && myMaterials.length > 0 ? (
                <div className="space-y-4">
                  {myMaterials.map((material) => (
                    <div
                      key={material.id}
                      className="flex items-center gap-4 p-4 rounded-lg bg-muted/50 hover-elevate transition-all"
                    >
                      <img
                        src={material.image}
                        alt={material.title}
                        className="h-16 w-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold">{material.title}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-1">
                          {material.description}
                        </p>
                      </div>
                      <Badge variant="secondary">{material.price} ر.س</Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">لم تضف أي مواد بعد</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="crafts" className="mt-6">
              {myCrafts && myCrafts.length > 0 ? (
                <div className="space-y-4">
                  {myCrafts.map((craft) => (
                    <div
                      key={craft.id}
                      className="flex items-center gap-4 p-4 rounded-lg bg-muted/50 hover-elevate transition-all"
                    >
                      <img
                        src={craft.image}
                        alt={craft.title}
                        className="h-16 w-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold">{craft.title}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-1">
                          {craft.description}
                        </p>
                      </div>
                      <Badge variant="secondary">{craft.price} ر.س</Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">لم تضف أي منتجات بعد</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="videos" className="mt-6">
              {myVideos && myVideos.length > 0 ? (
                <div className="space-y-4">
                  {myVideos.map((video) => (
                    <div
                      key={video.id}
                      className="flex items-center gap-4 p-4 rounded-lg bg-muted/50 hover-elevate transition-all"
                    >
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="h-16 w-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold">{video.title}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-1">
                          {video.description}
                        </p>
                      </div>
                      <div className="text-left space-y-1">
                        <div className="text-sm text-muted-foreground">{video.views} مشاهدة</div>
                        <div className="text-sm text-muted-foreground">{video.likes} إعجاب</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <VideoIcon className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">لم ترفع أي فيديوهات بعد</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </div>
  );
}
