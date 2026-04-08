import api from './api'

export const equipmentService = {
    async getEquipements(){
        return await api.get('/equipment');
    },

    async getEquipmentById(id){
        return await api.get('/equipment/' + id);
    },

    async addEquipement(newEquipement){
        return await api.post('/equipment', newEquipement);
    },
    async updateEquipement(id, updateEquipement){
        return await api.put(`/equipment/${id}`, updateEquipement);
    },

    async deleteEquipement(id){
        return await api.delete(`/equipment/${id}`);
    }
}