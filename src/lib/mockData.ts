import type { User, Material, Craft, Video, Comment, CartItem } from "../schema";

export const mockUser: User = {
  id: "demo-user-1",
  username: "مستخدم تجريبي",
  email: "demo@ecorenew.com",
  avatar: null,
  ecoPoints: 250,
  createdAt: new Date(),
};

export const mockMaterials: Material[] = [
  {
    id: "1",
    title: "زجاجات بلاستيكية",
    description: "مجموعة من الزجاجات البلاستيكية النظيفة - PET",
    type: "plastic",
    quantity: 15,
    unit: "كجم",
    price: 50,
    location: "الرياض، حي النرجس",
    image: "https://images.unsplash.com/photo-1569659112725-91b51b0cc5cc?w=800&h=600&fit=crop",
    sellerId: "demo-user-1",
    sellerName: "مستخدم تجريبي",
    sellerAvatar: null,
    status: "available",
    createdAt: new Date(),
  },
  {
    id: "2",
    title: "علب معدنية",
    description: "علب ألمنيوم نظيفة من المشروبات الغازية",
    type: "metal",
    quantity: 8,
    unit: "كجم",
    price: 35,
    location: "جدة، حي الزهراء",
    image: "https://images.unsplash.com/photo-1605600659908-0ef719419d41?w=800&h=600&fit=crop",
    sellerId: "demo-user-1",
    sellerName: "مستخدم تجريبي",
    sellerAvatar: null,
    status: "available",
    createdAt: new Date(),
  },
  {
    id: "3",
    title: "ورق كرتون",
    description: "صناديق كرتون نظيفة ومطوية",
    type: "paper",
    quantity: 25,
    unit: "كجم",
    price: 40,
    location: "الدمام، حي الفيصلية",
    image: "https://images.unsplash.com/photo-1594843310828-0e0f8a18a42c?w=800&h=600&fit=crop",
    sellerId: "demo-user-1",
    sellerName: "مستخدم تجريبي",
    sellerAvatar: null,
    status: "available",
    createdAt: new Date(),
  },
  {
    id: "4",
    title: "زجاج شفاف",
    description: "زجاجات وبرطمانات زجاجية نظيفة",
    type: "glass",
    quantity: 12,
    unit: "كجم",
    price: 30,
    location: "الخبر، حي العقربية",
    image: "https://images.unsplash.com/photo-1582731769838-904ddb3e5ade?w=800&h=600&fit=crop",
    sellerId: "demo-user-1",
    sellerName: "مستخدم تجريبي",
    sellerAvatar: null,
    status: "available",
    createdAt: new Date(),
  },
];

export const mockCrafts: Craft[] = [
  {
    id: "1",
    title: "حامل أقلام من الزجاجات",
    description: "حامل أقلام جميل مصنوع من زجاجات بلاستيكية معاد تدويرها",
    story: "صُنع من 3 زجاجات بلاستيكية ملونة بألوان طبيعية",
    category: "decor",
    price: 25,
    image: "https://images.unsplash.com/photo-1615799998603-7c6270a45196?w=800&h=600&fit=crop",
    materials: "3 زجاجات بلاستيكية + دهان طبيعي",
    creatorId: "demo-user-1",
    creatorName: "مستخدم تجريبي",
    creatorAvatar: null,
    stock: 5,
    createdAt: new Date(),
  },
  {
    id: "2",
    title: "إكسسوار حائط فني",
    description: "قطعة فنية للحائط من أغطية الزجاجات الملونة",
    story: "تم تجميع 100+ غطاء زجاجة لإنشاء هذا التصميم الفريد",
    category: "art",
    price: 120,
    image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&h=600&fit=crop",
    materials: "أغطية زجاجات ملونة + إطار خشبي معاد تدويره",
    creatorId: "demo-user-1",
    creatorName: "مستخدم تجريبي",
    creatorAvatar: null,
    stock: 2,
    createdAt: new Date(),
  },
  {
    id: "3",
    title: "حقيبة يد من القماش المعاد تدويره",
    description: "حقيبة أنيقة وعملية مصنوعة من ملابس قديمة",
    story: "صُنعت من قمصان جينز قديمة بتصميم عصري",
    category: "accessories",
    price: 85,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&h=600&fit=crop",
    materials: "جينز معاد تدويره + خيوط قوية",
    creatorId: "demo-user-1",
    creatorName: "مستخدم تجريبي",
    creatorAvatar: null,
    stock: 8,
    createdAt: new Date(),
  },
  {
    id: "4",
    title: "طاولة جانبية من الإطارات",
    description: "طاولة جانبية عملية من إطار سيارة معاد تدويره",
    story: "إطار سيارة قديم تحول إلى قطعة أثاث أنيقة",
    category: "furniture",
    price: 250,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=600&fit=crop",
    materials: "إطار سيارة + زجاج + دهان",
    creatorId: "demo-user-1",
    creatorName: "مستخدم تجريبي",
    creatorAvatar: null,
    stock: 3,
    createdAt: new Date(),
  },
];

export const mockVideos: Video[] = [
  {
    id: "1",
    title: "كيف تحول الزجاجات لأصيص نباتات",
    description: "طريقة سهلة لتحويل الزجاجات البلاستيكية إلى أصص جميلة للنباتات المنزلية",
    videoUrl: "https://www.youtube.com/watch?v=IvUU8joBb1Q",
    thumbnail: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=800&h=600&fit=crop",
    userId: "demo-user-1",
    userName: "مستخدم تجريبي",
    userAvatar: null,
    views: 1250,
    likes: 185,
    createdAt: new Date(),
  },
  {
    id: "2",
    title: "فن صنع الحقائب من الملابس القديمة",
    description: "تعلم كيف تحول قمصانك القديمة إلى حقائب عصرية وأنيقة",
    videoUrl: "https://www.youtube.com/watch?v=cMg8KaMdDYo",
    thumbnail: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&h=600&fit=crop",
    userId: "demo-user-1",
    userName: "مستخدم تجريبي",
    userAvatar: null,
    views: 2340,
    likes: 342,
    createdAt: new Date(),
  },
  {
    id: "3",
    title: "ديكورات منزلية من الكرتون",
    description: "أفكار إبداعية مذهلة لاستخدام الكرتون في تزيين المنزل",
    videoUrl: "https://www.youtube.com/watch?v=qIhS7X5tBR4",
    thumbnail: "https://images.unsplash.com/photo-1604147495798-57beb5d6af73?w=800&h=600&fit=crop",
    userId: "demo-user-1",
    userName: "مستخدم تجريبي",
    userAvatar: null,
    views: 1890,
    likes: 245,
    createdAt: new Date(),
  },
  {
    id: "4",
    title: "أفكار عبقرية لإعادة تدوير البلاستيك",
    description: "طرق مبتكرة لتحويل العبوات البلاستيكية لأشياء مفيدة",
    videoUrl: "https://www.youtube.com/watch?v=Y5vBQLD5Qr8",
    thumbnail: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&h=600&fit=crop",
    userId: "demo-user-1",
    userName: "مستخدم تجريبي",
    userAvatar: null,
    views: 3120,
    likes: 421,
    createdAt: new Date(),
  },
  {
    id: "5",
    title: "حرف يدوية من مواد معاد تدويرها",
    description: "صنع أشياء جميلة ومفيدة من مواد بسيطة معاد تدويرها",
    videoUrl: "https://www.youtube.com/watch?v=KfEoXVz_RRA",
    thumbnail: "https://images.unsplash.com/photo-1615799998603-7c6270a45196?w=800&h=600&fit=crop",
    userId: "demo-user-1",
    userName: "مستخدم تجريبي",
    userAvatar: null,
    views: 1567,
    likes: 198,
    createdAt: new Date(),
  },
];

export const mockComments: Comment[] = [];

export const mockCartItems: (CartItem & { craft: Craft })[] = [];

export class MockDataStore {
  private user = mockUser;
  private materials = [...mockMaterials];
  private crafts = [...mockCrafts];
  private videos = [...mockVideos];
  private comments = [...mockComments];
  private cartItems = [...mockCartItems];

  async getCurrentUser(): Promise<User> {
    return this.user;
  }

  async getAllMaterials(): Promise<Material[]> {
    return this.materials;
  }

  async getMaterialsBySeller(sellerId: string): Promise<Material[]> {
    return this.materials.filter(m => m.sellerId === sellerId);
  }

  async createMaterial(material: Omit<Material, 'id' | 'createdAt'>): Promise<Material> {
    const newMaterial: Material = {
      ...material,
      id: `material-${Date.now()}`,
      createdAt: new Date(),
    };
    this.materials.push(newMaterial);
    this.user.ecoPoints += 15;
    return newMaterial;
  }

  async deleteMaterial(id: string): Promise<boolean> {
    const index = this.materials.findIndex(m => m.id === id);
    if (index !== -1) {
      this.materials.splice(index, 1);
      return true;
    }
    return false;
  }

  async getAllCrafts(): Promise<Craft[]> {
    return this.crafts;
  }

  async getCraftsByCreator(creatorId: string): Promise<Craft[]> {
    return this.crafts.filter(c => c.creatorId === creatorId);
  }

  async createCraft(craft: Omit<Craft, 'id' | 'createdAt'>): Promise<Craft> {
    const newCraft: Craft = {
      ...craft,
      id: `craft-${Date.now()}`,
      createdAt: new Date(),
    };
    this.crafts.push(newCraft);
    this.user.ecoPoints += 15;
    return newCraft;
  }

  async deleteCraft(id: string): Promise<boolean> {
    const index = this.crafts.findIndex(c => c.id === id);
    if (index !== -1) {
      this.crafts.splice(index, 1);
      return true;
    }
    return false;
  }

  async getAllVideos(): Promise<Video[]> {
    return this.videos;
  }

  async getVideosByUser(userId: string): Promise<Video[]> {
    return this.videos.filter(v => v.userId === userId);
  }

  async createVideo(video: Omit<Video, 'id' | 'views' | 'likes' | 'createdAt'>): Promise<Video> {
    const newVideo: Video = {
      ...video,
      id: `video-${Date.now()}`,
      views: 0,
      likes: 0,
      createdAt: new Date(),
    };
    this.videos.push(newVideo);
    this.user.ecoPoints += 20;
    return newVideo;
  }

  async likeVideo(id: string): Promise<void> {
    const video = this.videos.find(v => v.id === id);
    if (video) {
      video.likes += 1;
      this.user.ecoPoints += 1;
    }
  }

  async deleteVideo(id: string): Promise<boolean> {
    const index = this.videos.findIndex(v => v.id === id);
    if (index !== -1) {
      this.videos.splice(index, 1);
      return true;
    }
    return false;
  }

  async getVideoComments(videoId: string): Promise<Comment[]> {
    return this.comments.filter(c => c.videoId === videoId);
  }

  async createComment(comment: Omit<Comment, 'id' | 'createdAt'>): Promise<Comment> {
    const newComment: Comment = {
      ...comment,
      id: `comment-${Date.now()}`,
      createdAt: new Date(),
    };
    this.comments.push(newComment);
    return newComment;
  }

  async getCartItems(userId: string): Promise<(CartItem & { craft: Craft })[]> {
    return this.cartItems.filter(item => item.userId === userId);
  }

  async addToCart(craftId: string): Promise<CartItem & { craft: Craft }> {
    const craft = this.crafts.find(c => c.id === craftId);
    if (!craft) throw new Error('Craft not found');

    const existingItem = this.cartItems.find(
      item => item.craftId === craftId && item.userId === this.user.id
    );

    if (existingItem) {
      existingItem.quantity += 1;
      return existingItem;
    }

    const newItem: CartItem & { craft: Craft } = {
      id: `cart-${Date.now()}`,
      userId: this.user.id,
      craftId,
      quantity: 1,
      createdAt: new Date(),
      craft,
    };
    this.cartItems.push(newItem);
    return newItem;
  }

  async removeFromCart(id: string): Promise<boolean> {
    const index = this.cartItems.findIndex(item => item.id === id);
    if (index !== -1) {
      this.cartItems.splice(index, 1);
      return true;
    }
    return false;
  }

  async clearCart(userId: string): Promise<void> {
    const userCartItems = this.cartItems.filter(item => item.userId === userId);
    const totalPoints = userCartItems.reduce((sum, item) => sum + (item.quantity * 25), 0);
    this.user.ecoPoints += totalPoints;
    this.cartItems = this.cartItems.filter(item => item.userId !== userId);
  }
}

export const mockDataStore = new MockDataStore();
