import { QueryClient } from "@tanstack/react-query";
import { mockDataStore } from "./mockData";

export async function apiRequest(
  method: string,
  url: string,
  data?: unknown | undefined,
): Promise<any> {
  const parts = url.split('/').filter(Boolean);
  
  if (url.includes('/api/users/current')) {
    return { json: async () => await mockDataStore.getCurrentUser() };
  }
  
  if (url.includes('/api/materials')) {
    if (url.includes('/my')) {
      const user = await mockDataStore.getCurrentUser();
      return { json: async () => await mockDataStore.getMaterialsBySeller(user.id) };
    }
    
    if (method === 'POST') {
      const material = await mockDataStore.createMaterial(data as any);
      const user = await mockDataStore.getCurrentUser();
      return { json: async () => ({ material, user }) };
    }
    
    if (method === 'DELETE') {
      const id = parts[parts.length - 1];
      await mockDataStore.deleteMaterial(id);
      return { json: async () => ({}) };
    }
    
    return { json: async () => await mockDataStore.getAllMaterials() };
  }
  
  if (url.includes('/api/crafts')) {
    if (url.includes('/my')) {
      const user = await mockDataStore.getCurrentUser();
      return { json: async () => await mockDataStore.getCraftsByCreator(user.id) };
    }
    
    if (method === 'POST') {
      const craft = await mockDataStore.createCraft(data as any);
      const user = await mockDataStore.getCurrentUser();
      return { json: async () => ({ craft, user }) };
    }
    
    if (method === 'DELETE') {
      const id = parts[parts.length - 1];
      await mockDataStore.deleteCraft(id);
      return { json: async () => ({}) };
    }
    
    return { json: async () => await mockDataStore.getAllCrafts() };
  }
  
  if (url.includes('/api/videos')) {
    if (url.includes('/my')) {
      const user = await mockDataStore.getCurrentUser();
      return { json: async () => await mockDataStore.getVideosByUser(user.id) };
    }
    
    if (url.includes('/like')) {
      const id = parts[parts.indexOf('videos') + 1];
      await mockDataStore.likeVideo(id);
      return { json: async () => ({}) };
    }
    
    if (url.includes('/comments')) {
      const id = parts[parts.indexOf('videos') + 1];
      
      if (method === 'POST') {
        const comment = await mockDataStore.createComment(data as any);
        return { json: async () => comment };
      }
      
      return { json: async () => await mockDataStore.getVideoComments(id) };
    }
    
    if (method === 'POST') {
      const video = await mockDataStore.createVideo(data as any);
      const user = await mockDataStore.getCurrentUser();
      return { json: async () => ({ video, user }) };
    }
    
    if (method === 'DELETE') {
      const id = parts[parts.length - 1];
      await mockDataStore.deleteVideo(id);
      return { json: async () => ({}) };
    }
    
    return { json: async () => await mockDataStore.getAllVideos() };
  }
  
  if (url.includes('/api/cart')) {
    const user = await mockDataStore.getCurrentUser();
    
    if (url.includes('/clear')) {
      await mockDataStore.clearCart(user.id);
      return { json: async () => ({}) };
    }
    
    if (method === 'POST') {
      const item = await mockDataStore.addToCart((data as any).craftId);
      return { json: async () => item };
    }
    
    if (method === 'DELETE') {
      const id = parts[parts.length - 1];
      await mockDataStore.removeFromCart(id);
      return { json: async () => ({}) };
    }
    
    return { json: async () => await mockDataStore.getCartItems(user.id) };
  }
  
  return { json: async () => ({}) };
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: async ({ queryKey }) => {
        const res = await apiRequest("GET", queryKey.join("/") as string);
        return await res.json();
      },
      refetchInterval: false,
      refetchOnWindowFocus: false,
      staleTime: Infinity,
      retry: false,
    },
    mutations: {
      retry: false,
    },
  },
});
