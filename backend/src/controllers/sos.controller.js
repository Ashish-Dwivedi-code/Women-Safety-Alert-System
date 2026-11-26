import { SOS } from "../models/SOS.model.js";

import { ApiError } from "../utils/ApiError.js";
import { asynchandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { sendSMS } from "../utils/sendSMS.js";
import { makeCall } from "../utils/sendCall.js";

import { User } from "../models/user.model.js";
import { getIO } from "../socket/socket.js";



const createSOS = asynchandler(async(req,res) => {

    const { latitude, longitude, message} = req.body;

    if(!latitude || !longitude) {
        throw new ApiError(400,"Latitude and longitude are required")
    }

    const sos = await SOS.create({
        user : req.user._id,
        latitude,
        longitude,
        message: message || "Emergency alert"
    })

    const populatedSOS = await SOS.findById(sos._id)
    .populate("user", "name email");

    const io = getIO();

    io.emit(
        "new-sos-alert",
        populatedSOS
    );

    const user = await User.findById(req.user._id);

    const locationLink = `https://maps.google.com/?q=${latitude},${longitude}`;

    const smsMessage =  `WOMEN SAFETY ALERT !!! 
                        ${user.name} needs help.
                    Location: ${locationLink}
                            `; 

    const callMessage =
        `Women safety alert. ${user.name} needs help. ` +
        `Latitude ${latitude}, longitude ${longitude}. ` +
        `Location link has been sent by SMS.`;

    for (
        const contact
        of user.trustedContacts
        ) {
            await sendSMS(
                contact.phone,
                smsMessage
            );

            await makeCall(
                contact.phone,
                callMessage
            );
        }


    return res.status(201).json(
            new ApiResponse(201, sos, "SOS registered successfully")
    )


})

const getMySOSAlerts = asynchandler(async(req,res)=> {

    try {
        const alerts = await SOS.find({
            user : req.user._id
        }).sort({createdAt : -1});
    
        return res.status(200).json({
            success : true,
            count : alerts.length,
            data : alerts
        })
    } catch (error) {
        if (error instanceof ApiError) throw error;

        throw new ApiError(500, error.message)
    }
})

const resolveSOS = asynchandler(async(req,res) => {

    try {
        const sos = await SOS.findById(req.params.sosId);
    
         if (!sos) {
               throw new ApiError(400,"SOS alert not found")
            }
    
        if(sos.user.toString() !== req.user._id.toString()) {
            throw new ApiError(403,"Unauthorized user")
        }
    
        sos.status = "resolved";
    
        await sos.save();
    
        return res.status(200).json({
            success : true,
            message : "SOS alert resolved",
            data : sos
        });
    } catch (error) {
        if (error instanceof ApiError) throw error;

        throw new ApiError(500, error.message)
    }
    
})

export {
    createSOS,
    getMySOSAlerts,
    resolveSOS
}