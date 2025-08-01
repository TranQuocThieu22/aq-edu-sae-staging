import baseAxios from "@/api/config/baseAxios";

export default async function useQ_Event_Delete(id:number) {
    const response = await baseAxios.post("Event/Delete", { 
      id: id, 
      isEnabled: false
  });
    
    return response;
}