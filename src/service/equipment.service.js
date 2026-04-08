import api from './api'

export const equipmentService = {
    getEquipments(){
        return api.get('/equipment');
    },

    getEquipmentById(id){
        return api.get('/equipment/' + id);
    },

    addEquipment(newEquipment){
        return api.post('/equipment', newEquipment);
    },
    updateEquipment(id, updateEquipment){
        return api.put(`/equipment/${id}`, updateEquipment);
    },

    deleteEquipment(id){
        return api.delete(`/equipment/${id}`);
    }
}