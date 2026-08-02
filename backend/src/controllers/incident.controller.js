console.log("INCIDENT CONTROLLER LOADED");


import { Incident } from "../models/Incident.model.js"
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asynchandler } from "../utils/asyncHandler.js"
import jwt from "jsonwebtoken"
import { uploadOnCloudinary } from "../utils/cloudinary.js";







const createIncident = asynchandler(async (req, res) => {

        console.log("BODY:", req.body);
        console.log("FILES:", req.files);

        
    
        const { category, description, latitude, longitude } = req.body;

        

        if (!category || !description || !latitude ||
            !longitude) {
            throw new ApiError(400, "all fields are required")
        }

        
        
        let imageURL = "";

        if(req.files?.image?.length > 0) {

            const imageLocalPath = req.files.image[0].path;

            if(!imageLocalPath) {
                throw new ApiError(400,"image local file path is required");
            }

            // upload to cloudinary
            const uploadedImage  = await uploadOnCloudinary(imageLocalPath);

            if(!uploadedImage ) {
                throw new ApiError(400,"error during uploading to cloudinary");
            }

            imageURL = uploadedImage.url;
        }
        
        const incident = await Incident.create({
            user: req.user._id,
            category,
            description,
            image : imageURL,
            latitude,
            longitude
        });
       

        return res.status(201).json(
            new ApiResponse(200, incident, "Incident reported successfully")
        )
    
})

const getAllIncidents = asynchandler(async (req, res) => {

    const incidents = await Incident.find()
        .populate("user", "name email")
        .sort({ createdAt: -1 })

    if (!incidents) {
        throw new ApiError(500, "error during getting all incidents")
    }

    return res.status(200).json({
        success: true,
        count: incidents.length,
        data: incidents
    });
})

const getIncidentById = asynchandler(async (req, res) => {
    try {
        console.log("GET INCIDENT BY ID CALLED");
        console.log(req.params);

        const incident = await Incident.findById(req.params.incidentId)
            .populate("user", "name email");

        if (!incident) {
            return res.status(404).json({
                success: false,
                message: "Incident not found"
            });
        }

        res.status(200).json({
            success: true,
            data: incident
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

const updateIncident = asynchandler(async (req, res) => {
    try {

        const incident = await Incident.findById(req.params.incidentId);

        if (!incident) {
            return res.status(404).json({
                success: false,
                message: "Incident not found"
            });
        }

        if (
            incident.user.toString() !==
            req.user._id.toString()
        ) {
            return res.status(403).json({
                success: false,
                message: "Unauthorized"
            });
        }

        const updatedIncident =
            await Incident.findByIdAndUpdate(
                req.params.incidentId,
                req.body,
                {
                    new: true,
                    runValidators: true
                }
            );

        res.status(200).json({
            success: true,
            message: "Incident updated successfully",
            data: updatedIncident
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

const deleteIncident = asynchandler(async (req, res) => {
    try {

        const incident = await Incident.findById(req.params.incidentId);

        if (!incident) {
            return res.status(404).json({
                success: false,
                message: "Incident not found"
            });
        }

        if (
            incident.user.toString() !==
            req.user._id.toString()
        ) {
            return res.status(403).json({
                success: false,
                message: "Unauthorized"
            });
        }

        await incident.deleteOne();

        res.status(200).json({
            success: true,
            message: "Incident deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

const getMyIncidents = asynchandler(async (req, res) => {
    console.log("GET MY INCIDENTS CALLED");
    const incidents = await Incident.find({
        user: req.user._id
    });

    return res.status(200).json(
        new ApiResponse(
            200,
            incidents,
            "Incidents fetched successfully"
        )
    );
});


export {
    createIncident,
    getAllIncidents,
    getIncidentById,
    updateIncident,
    deleteIncident,
    getMyIncidents
};


