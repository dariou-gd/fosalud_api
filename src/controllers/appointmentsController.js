const appointmentController = {};

import appointmentModel from "../models/appointments.js"

//SELECT

appointmentController.getAppointments = async (req, res) => {
    const appointments = await appointmentModel.find()
    res.json(appointments)
}

//INSERT
appointmentController.postAppointments = async (req, res) => {
    // #1 Solicitamos los campos
    const {userId, date, reason, status} = req.body;

    const newAppointments = new appointmentModel({userId, date, reason, status})

    await newAppointments.save()

    res.json({message: "Appointment save"})
}

//ELIMINAR
appointmentController.deleteAppointments = async (req, res) => {
    await appointmentModel.findByIdAndDelete(req.params.id)
    res.json({message: "Appointment deleted"})
}

//UPDATE
appointmentController.putAppointments = async (req, res) => {
    // Solicitamos los nuevo valores
    const {userId, date, reason, status} = req.body;
    await appointmentModel.findByIdAndUpdate(req.params.id, {userId, date, reason, status}, {new: true})

        res.json ({message: "appointment updated"})
};

appointmentController.getAppointmentById = async (req, res) => {
    try {
        const product = await appointmentModel.findById(req.params.id)

        if(!product){
            return res.status(404).json({message: "appointment not found"})
        }

        return res.status(200).json({product});
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"})
    }
};

export default appointmentController;