import {ref} from "vue";
import {equipmentService} from "@/service/equipment.service.js";

export function useEquipment() {
    const equipments = ref([])
    const equipmentToEdit = ref(null)
    const loading = ref(false)
    const error = ref(false)

    const normalize = ({type,...rest}) => {
        return {
            ...rest,
            type: type? type.toLowerCase() : 'autre'
        }
    }

    const fetchEquipments = async () => {
        loading.value = true
        try{
            const response = await equipmentService.getEquipements()
            equipments.value = response.data.map(normalize)

        } catch(error) {
            error.value = "Erreur lors du chargement des données"
        } finally {
            loading.value = false
        }
    }

    const fetchEquipmentById = async (id) => {
        loading.value = true
        try{
            const response = await equipmentService.getEquipmentById(id);
            equipmentToEdit.value = normalize(response.data);

        }catch(error) {
            error.value = "Erreur lors du chargement de la donnéé"
            console.error(error)
        } finally {
            loading.value = false
        }
    }

    const addEquipment = async (equipment) => {
        loading.value = true
        try{
            const response = await equipmentService.addEquipement(equipment);
        } catch(error) {
            error.value = "Erreur lors du chargement de la donnéé"
            console.error(error)
        } finally {
            loading.value = false
        }
    }

    const updateEquipment = async (id,equipment) => {
        loading.value = true
        try{
            const response = await equipmentService.updateEquipement(id,equipment);
        } catch(error) {
            error.value = "Erreur lors du chargement de la donnéé"
            console.error(error)
        } finally {
            loading.value = false
        }
    }

    const deleteEquipment = async (id) => {
        try {
            await equipmentService.deleteEquipement(id)
            equipments.value = equipments.value.filter(e => e.id !== id)
        } catch (err) {
            error.value = "Erreur lors de la suppression"
        }
    }

    return {
        equipments,
        equipmentToEdit,
        loading,
        error,
        fetchEquipments,
        fetchEquipmentById,
        addEquipment,
        updateEquipment,
        deleteEquipment,
    }
}