import { User } from "../models/user.model.js";
import { Incident } from "../models/Incident.model.js";
import { SOS } from "../models/SOS.model.js";

import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asynchandler } from "../utils/asyncHandler.js";


const getDashboardStats = asynchandler(async (req, res) => {

    const totalUsers = await User.countDocuments({
        role: "user"
    });

    const totalIncidents =
        await Incident.countDocuments();

    const totalSOS =
        await SOS.countDocuments();

    return res.status(200).json(
        new ApiResponse(
            200,
            {
                totalUsers,
                totalIncidents,
                totalSOS
            },
            "Dashboard stats fetched"
        )
    );
});

const getAllUsers = asynchandler(async (req, res) => {

    const users = await User.find({
        role: "user"
    }).select("-password -refreshToken");

    const usersWithStats = await Promise.all(

        users.map(async (user) => {

            const incidentCount =
                await Incident.countDocuments({
                    user: user._id
                });

            const sosCount =
                await SOS.countDocuments({
                    user: user._id
                });

            return {

                ...user.toObject(),

                incidentCount,

                sosCount

            };

        })

    );

   return res.status(200).json(

    new ApiResponse(

        200,

        usersWithStats,

        "Users fetched successfully"

    )

);
});

const getAllIncidents = asynchandler(async (req, res) => {

    const incidents = await Incident.find()
        .populate("user", "name email")
        .sort({ createdAt: -1 });

    const stats = {

        totalIncidents: incidents.length,

        pending: incidents.filter(
            i => i.status === "Pending"
        ).length,

        underReview: incidents.filter(
            i => i.status === "Under Review"
        ).length,

        resolved: incidents.filter(
            i => i.status === "Resolved"
        ).length

    };

    return res.status(200).json(

        new ApiResponse(

            200,

            {

                stats,

                incidents

            },

            "All incidents fetched"

        )

    );

});

const getAllSOSAlerts = asynchandler(async(req,res)=>{

const alerts = await SOS.find()

.populate("user","name email")

.sort({createdAt:-1});

const stats={

totalSOS:alerts.length,

active:alerts.filter(

a=>a.status==="active"

).length,

resolved:alerts.filter(

a=>a.status==="resolved"

).length

};

return res.status(200).json(

new ApiResponse(

200,

{

stats,

alerts

},

"All SOS fetched"

)

);

});

const getAnalytics = asynchandler(async (req, res) => {

    const [
        totalUsers,
        totalIncidents,
        totalSOS,
        categoryStats,
        monthlyIncidents
    ] = await Promise.all([
        User.countDocuments({ role: "user" }),
        Incident.countDocuments(),
        SOS.countDocuments(),

        Incident.aggregate([
            {
                $group: {
                    _id: "$category",
                    count: { $sum: 1 }
                }
            }
        ]),

        Incident.aggregate([
            {
                $group: {
                    _id: {
                        month: {
                            $month: "$createdAt"
                        }
                    },
                    count: {
                        $sum: 1
                    }
                }
            }
        ])
    ]);

    return res.status(200).json(
        new ApiResponse(
            200,
            {
                totalUsers,
                totalIncidents,
                totalSOS,
                categoryStats,
                monthlyIncidents
            },
            "Analytics fetched successfully"
        )
    );
});

const getHeatmapData = asynchandler(async (req, res) => {

    const heatmapData =
    await Incident.aggregate([

        {
            $group: {
                _id: {
                    latitude: "$latitude",
                    longitude: "$longitude"
                },

                count: {
                    $sum: 1
                }
            }
        }
    ]);

    const formattedData =
    heatmapData.map(item => ({

        latitude:
        item._id.latitude,

        longitude:
        item._id.longitude,

        count:
        item.count
    }));

    return res.status(200).json(
        new ApiResponse(
            200,
            formattedData,
            "Heatmap data fetched successfully"
        )
    );
});

const updateIncidentStatus = asynchandler(async (req, res) => {

    const { status } = req.body;

    if (!["Pending", "Under Review", "Resolved"].includes(status)) {
        throw new ApiError(400, "Invalid incident status");
    }

    const incident =
    await Incident.findById(
        req.params.incidentId
    );

    if (!incident) {

        throw new ApiError(
            404,
            "Incident not found"
        );

    }

    incident.status = status;

    await incident.save();

    return res.status(200).json(

        new ApiResponse(
            200,
            incident,
            "Status Updated"
        )

    );

});

const resolveSOSAdmin = asynchandler(async (req, res) => {

    const sos = await SOS.findById(
        req.params.sosId
    );

    if (!sos) {

        throw new ApiError(
            404,
            "SOS Alert not found"
        );

    }

    sos.status = "resolved";

    await sos.save();

    return res.status(200).json(

        new ApiResponse(
            200,
            sos,
            "SOS Alert Resolved"
        )

    );

});


export {
    getDashboardStats,
    getAllUsers,
    getAllIncidents,
    getAllSOSAlerts,
    getAnalytics,
    getHeatmapData,
    updateIncidentStatus,
    resolveSOSAdmin
}